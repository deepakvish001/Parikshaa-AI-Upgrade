const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);   // the side of the cube is already read, as a BigInt (the answer can pass 2^53 - 1)

// yahan likho: print n * n * n
