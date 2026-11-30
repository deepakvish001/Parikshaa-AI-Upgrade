const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = BigInt(data[0]);   // the 2 card numbers are already read
const b = BigInt(data[1]);   // BigInt, because a * b can pass 2^53

// yahan likho: print POSITIVE, NEGATIVE or ZERO for the sign of a * b
