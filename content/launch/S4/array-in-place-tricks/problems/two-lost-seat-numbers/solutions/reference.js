const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const b = data.slice(1, n - 1);   // the n - 2 seats on the chart
// XOR of all seats and all chart seats = XOR of the 2 lost seats
let both = 0;
for (let k = 1; k <= n; k++) both ^= k;
for (const v of b) both ^= v;
const low = both & -both;   // a bit where the 2 lost seats differ
let g = 0;
for (let k = 1; k <= n; k++) if (k & low) g ^= k;
for (const v of b) if (v & low) g ^= v;
let p = g, q = both ^ g;
if (p > q) [p, q] = [q, p];
process.stdout.write(p + " " + q + "\n");
