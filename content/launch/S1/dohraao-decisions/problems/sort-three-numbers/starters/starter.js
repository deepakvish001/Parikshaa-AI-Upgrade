const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let a = Number(data[0]), b = Number(data[1]), c = Number(data[2]);   // the 3 numbers are already read

// yahan likho: put a, b, c in increasing order with if and swaps only (no sort, no loops), then print a b c
