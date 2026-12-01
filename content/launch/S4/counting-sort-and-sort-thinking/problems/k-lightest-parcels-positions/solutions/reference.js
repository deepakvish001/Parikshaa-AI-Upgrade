const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
// Sort the positions by (weight, position): lighter first, and on equal weight the smaller position first.
const idx = new Array(n);
for (let i = 0; i < n; i++) idx[i] = i + 1;
idx.sort((p, q) => data[1 + p] - data[1 + q] || p - q);
const take = new Uint8Array(n + 1);
for (let j = 0; j < k; j++) take[idx[j]] = 1;
// Walk the shelf from position 1 to n, so the positions come out in increasing order.
const out = [];
for (let p = 1; p <= n; p++) if (take[p]) out.push(p);
process.stdout.write(out.join(" ") + "\n");
