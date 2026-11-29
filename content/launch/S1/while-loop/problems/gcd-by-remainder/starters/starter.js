const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// BigInt: a and b go up to 10^18, above 2^53, so plain Number is not exact. Zero is written 0n.
let a = BigInt(data[0]), b = BigInt(data[1]);   // a and b are already read

// yahan likho: while b is not 0n, replace (a, b) by (b, a % b); then print a.toString()
