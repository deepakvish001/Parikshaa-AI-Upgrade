const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);
const n = data[0];
const a = Float64Array.from(data.slice(1, 1 + n)).sort();
const b = Float64Array.from(data.slice(1 + n, 1 + 2 * n)).sort();
// The total can reach 10^17, beyond 2^53, so add the products as BigInt.
// Each single product is at most 10^12, which a Number holds exactly.
let total = 0n;
for (let i = 0; i < n; i++) total += BigInt(a[i] * b[n - 1 - i]);
process.stdout.write(total.toString() + "\n");
