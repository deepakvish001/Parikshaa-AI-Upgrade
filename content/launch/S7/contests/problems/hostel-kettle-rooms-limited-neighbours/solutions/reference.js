const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestKettles(c, edges, k) {
  const n = c.length;
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of edges) {
    near[a].push(b);
    near[b].push(a);
  }
  const up = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const v = order[i];
    for (const u of near[v]) {
      if (u !== up[v]) {
        up[u] = v;
        order.push(u);
      }
    }
  }
  const own = new Array(n + 1).fill(0);
  const spare = new Array(n + 1).fill(0);
  const child = new Array(n + 1).fill(0);
  const parent = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i];
    let rest = 0;
    let extra = Infinity;
    const gains = [];
    for (const u of near[v]) {
      if (u === up[v]) continue;
      const alone = Math.min(own[u], child[u]);
      rest += alone;
      extra = Math.min(extra, spare[u] - alone);
      if (alone > parent[u]) gains.push(alone - parent[u]);
    }
    gains.sort((a, b) => b - a);
    const kettle = c[v - 1] + rest;
    let taken = 0;
    let held = 0;
    for (let j = 0; j < gains.length && j < k; j++) {
      taken += gains[j];
      if (j < k - 1) held += gains[j];
    }
    own[v] = kettle - taken;
    spare[v] = kettle - held;
    child[v] = rest + extra;
    parent[v] = rest;
  }
  return Math.min(own[1], child[1]);
}

const n = data[0];
const k = data[1];
const c = data.slice(2, 2 + n);
const edges = [];
for (let i = 2 + n; i + 1 < data.length; i += 2) edges.push([data[i], data[i + 1]]);
console.log(cheapestKettles(c, edges, k));
