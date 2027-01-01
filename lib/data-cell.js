"use strict";
const eaw = require("eastasianwidth");

/**
 * DataCell of ListIt rows.
 *
 * @class
 */
function DataCell() {
    this.data = "";
}

module.exports = DataCell;

DataCell.prototype.getData = function() {
    return this.data;
};

DataCell.prototype.setData = function(data) {
    this.data = data;
};

DataCell.prototype.visibleLength = function() {
    if(typeof(this.data) != "string") {
        return ("" + this.data).length;
    }
    return DataCell.visibleLength(this.data);
};

DataCell.lines = function(data) {
    return typeof(data) === "string" ? data.split(/\r\n?|\n/) : [data];
};

DataCell.visibleLength = function(data) {
    // Remove escape sequences for text style from the string
    // eslint-disable-next-line no-control-regex
    const s = data.replace(/\x1b[^m]*m/g, "");
    if(!/[\r\n]/.test(s)) {
        return eaw.length(s);
    }
    return DataCell.lines(s).reduce((width, line) => Math.max(width, eaw.length(line)), 0);
};
