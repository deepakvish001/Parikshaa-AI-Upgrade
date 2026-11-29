const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the first chest number is already read
const b = Number(data[1]);   // the last chest number is already read

// yahan likho: find the first odd number that is at least a, then use a for loop with a step of 2 up to b;
// print the odd numbers on one line with single spaces (an empty line if there are none)
