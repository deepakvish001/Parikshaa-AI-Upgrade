const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const roll = Number(data[0]);    // the roll number is already read
const name = data[1];            // the name is already read
const marks = Number(data[2]);   // the marks are already read

// yahan likho: print the header line and the row, with | and one space on each side of every value
