const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// A Float64Array sorts as numbers (not as text). Totals stay under 4 * 10^14 < 2^53: exact.
const x = new Float64Array(n);
for (let i = 0; i < n; i++) x[i] = Number(data[1 + i]);
x.sort();
// The smallest best point is the lower middle house, index (n - 1) / 2.
const p = x[Math.floor((n - 1) / 2)];
let total = 0;
for (let i = 0; i < n; i++) total += Math.abs(x[i] - p);
process.stdout.write(total + " " + p + "\n");
