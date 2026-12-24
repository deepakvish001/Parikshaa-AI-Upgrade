const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostCash(n, c, roads) {
  const top = Infinity;
  const best = new Array(n + 1).fill(-1);
  best[1] = c;
  for (let turn = 0; turn < 3 * n; turn++) {
    let changed = false;
    for (const [u, v, w] of roads) {
      if (best[u] < 0) continue;
      const cash = best[u] + w;
      if (cash < 0) continue;
      if (cash > best[v]) {
        best[v] = turn >= n ? top : cash;
        changed = true;
      }
    }
    if (!changed) break;
  }
  return best[n] === top ? -2 : best[n];
}

const [n, m, c] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(mostCash(n, c, roads));
