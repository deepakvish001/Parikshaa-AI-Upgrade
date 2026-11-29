const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const length = Number(data[0]);   // the plot's length is already read
const width = Number(data[1]);    // the plot's width is already read

// this runs, but gives a Wrong Answer: find and fix the bug
console.log("DEBUG length=" + length + " width=" + width);
console.log("Plot: " + length + " by " + width);
