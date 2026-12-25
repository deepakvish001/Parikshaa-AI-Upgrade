const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// s[0] and c[0] belong to village 1. Return the smallest total cost.
function depotCost(n, m, s, c, u, v, w) {
  const parent = [...Array(n + 1).keys()];
  const low = [0, ...c];
  const done = new Array(n + 1).fill(false);
  const find = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  const roads = [...Array(m).keys()].sort((i, j) => w[i] - w[j]);
  const demand = [...Array(n).keys()].sort((i, j) => s[i] - s[j]);
  let total = 0, e = 0;
  for (const j of demand) {
    while (e < m && w[roads[e]] <= s[j]) {
      const i = roads[e++];
      const a = find(u[i]), b = find(v[i]);
      if (a !== b) {
        parent[b] = a;
        low[a] = Math.min(low[a], low[b]);
        done[a] = done[a] || done[b];
      }
    }
    const r = find(j + 1);
    if (!done[r]) {
      done[r] = true;
      total += low[r];
    }
  }
  return total;
}

const [n, m] = data;
const s = data.slice(2, 2 + n), c = data.slice(2 + n, 2 + 2 * n);
const u = [], v = [], w = [];
for (let i = 0, at = 2 + 2 * n; i < m; i++, at += 3) {
  u.push(data[at]);
  v.push(data[at + 1]);
  w.push(data[at + 2]);
}
console.log(String(depotCost(n, m, s, c, u, v, w)));
