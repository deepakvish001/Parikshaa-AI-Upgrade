const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the starting number is already read

// yahan likho: print n rows; row i counts down n, n - 1, ..., i with one space between 2 numbers and no space at the ends
