const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = BigInt(data[0]);   // the 2 distances are already read as BigInt (10^18 is more than 2^53)
let q = BigInt(data[1]);

// yahan likho: swap p and q with temp, print p and q, then print p + q
