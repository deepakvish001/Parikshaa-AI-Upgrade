const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = BigInt(data[0]);   // the 2 numbers are already read as BigInt (the product can pass 2^53 - 1)
const b = BigInt(data[1]);

// yahan likho: multiply a and b, then print the product
