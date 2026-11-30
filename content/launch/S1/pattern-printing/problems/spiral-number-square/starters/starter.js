const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // n is already read

// yahan likho: print the n x n spiral of 1 to n * n, without an array
