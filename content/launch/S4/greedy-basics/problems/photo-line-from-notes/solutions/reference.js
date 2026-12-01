const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const h = [], k = [];
for (let p = 0; p < n; p++) {
  h.push(data[1 + 2 * p]);
  k.push(data[2 + 2 * p]);
}
// tallest first; among equal heights, the smaller count first
const order = [...Array(n).keys()].sort((a, b) => (h[a] !== h[b] ? h[b] - h[a] : k[a] - k[b]));
const line = [];   // ids (1-based), front to back
for (const p of order) line.splice(k[p], 0, p + 1);
process.stdout.write(line.join(" ") + "\n");
