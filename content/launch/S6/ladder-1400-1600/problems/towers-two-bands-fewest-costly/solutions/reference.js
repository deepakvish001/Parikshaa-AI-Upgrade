const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function costlyTowers(n, edges) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    near[u].push(v);
    near[v].push(u);
  }
  const band = new Int8Array(n + 1).fill(-1);
  let total = 0;
  for (let s = 1; s <= n; s++) {
    if (band[s] >= 0) continue;
    band[s] = 0;
    const group = [s];
    const count = [1, 0];
    for (let i = 0; i < group.length; i++) {
      const a = group[i];
      for (const b of near[a]) {
        if (band[b] < 0) {
          band[b] = 1 - band[a];
          count[band[b]]++;
          group.push(b);
        } else if (band[b] === band[a]) {
          return -1;
        }
      }
    }
    total += Math.min(count[0], count[1]);
  }
  return total;
}

const n = data[0];
const edges = [];
for (let i = 0; i < data[1]; i++) edges.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(costlyTowers(n, edges));
