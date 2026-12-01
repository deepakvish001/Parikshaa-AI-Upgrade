// Sort the gifts by (price, index) and take the cheapest while the total stays within B.
// B can reach 10^14 and the total 5 * 10^13: both are exact as numbers (below 2^53).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const B = Number(data[pos++]);
  const p = new Array(n);
  for (let i = 0; i < n; i++) p[i] = Number(data[pos++]);
  const order = Array.from({ length: n }, (_, i) => i);
  order.sort((x, y) => (p[x] !== p[y] ? p[x] - p[y] : x - y));
  let total = 0, k = 0;
  while (k < n && total + p[order[k]] <= B) {
    total += p[order[k]];
    k++;
  }
  const chosen = order.slice(0, k).sort((x, y) => x - y);
  out.push([k, ...chosen.map((x) => x + 1)].join(" "));
}
process.stdout.write(out.join("\n") + "\n");
