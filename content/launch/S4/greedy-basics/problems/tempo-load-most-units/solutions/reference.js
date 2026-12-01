const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);
const m = data[0];
let left = data[1]; // free crate slots in the tempo
const kinds = [];
for (let i = 0; i < m; i++) kinds.push([data[3 + 2 * i], data[2 + 2 * i]]); // [u, c]
// The heaviest crates first.
kinds.sort((a, b) => b[0] - a[0]);
// The total is at most 10^9 * 10^6 = 10^15, below 2^53, so a Number stays exact.
let total = 0;
for (const [u, c] of kinds) {
  if (left === 0) break;
  const take = Math.min(c, left);
  total += take * u;
  left -= take;
}
process.stdout.write(String(total) + "\n");
