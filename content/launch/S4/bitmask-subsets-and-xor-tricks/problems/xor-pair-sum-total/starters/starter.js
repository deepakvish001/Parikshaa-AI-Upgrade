const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
let total = 0n;   // BigInt: the total can pass 2^53
// TODO: the sum of a[i] ^ a[j] over all pairs i < j
process.stdout.write(total.toString() + "\n");
