const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);
const total = n * (n + 1n) / 2n;   // up to 5 * 10^17: past 2^53 - 1, so BigInt
console.log(total.toString());
