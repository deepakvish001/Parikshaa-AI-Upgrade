const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = BigInt(data[0]);   // account part, cheque number and bank key are already read
const b = BigInt(data[1]);   // BigInt: a * b can reach 10^18, past 2^53 - 1
const m = BigInt(data[2]);

// yahan likho: print (a * b) % m
