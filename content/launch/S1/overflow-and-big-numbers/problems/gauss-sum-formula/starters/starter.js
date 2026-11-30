const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);   // the number of rows is already read, as a BigInt (the answer can pass 2^53 - 1)

// yahan likho: print n * (n + 1n) / 2n (multiply first, then halve)
