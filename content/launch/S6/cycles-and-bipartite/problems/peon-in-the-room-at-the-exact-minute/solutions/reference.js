const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function canBeThere(n, corridors, bells) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of corridors) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const best = new Int32Array(2 * n + 2).fill(-1);
  best[2] = 0;
  const order = [2];
  for (let i = 0; i < order.length; i++) {
    const state = order[i];
    const u = state >> 1;
    const p = state & 1;
    for (const v of adj[u]) {
      const nxt = 2 * v + 1 - p;
      if (best[nxt] < 0) {
        best[nxt] = best[state] + 1;
        order.push(nxt);
      }
    }
  }
  return bells
    .map(([r, t]) => {
      const first = best[2 * r + (t % 2)];
      return first >= 0 && first <= t && (t === 0 || adj[1].length > 0) ? "Y" : "N";
    })
    .join("");
}

const [n, m, q] = data;
const corridors = [];
for (let i = 0; i < m; i++) corridors.push([data[3 + 2 * i], data[4 + 2 * i]]);
const bells = [];
for (let j = 0; j < q; j++) bells.push([data[3 + 2 * m + 2 * j], data[4 + 2 * m + 2 * j]]);
console.log(canBeThere(n, corridors, bells));
