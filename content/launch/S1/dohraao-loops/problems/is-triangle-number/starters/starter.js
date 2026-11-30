const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of oranges is already read (a Number is exact up to 2^53)

// yahan likho: add k = 1, 2, 3, ... to a 64-bit total while the total is less than n; then print YES and k if the total equals n, else print NO
