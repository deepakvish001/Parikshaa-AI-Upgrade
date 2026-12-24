const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestRepairs(n, bridges) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, s] of bridges) {
    near[u].push([v, s]);
    near[v].push([u, s]);
  }
  const order = [1];
  const parent = new Array(n + 1).fill(0);
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    for (const [v] of near[u])
      if (v !== parent[u]) {
        parent[v] = u;
        order.push(v);
      }
  }
  const spare = new Array(n + 1).fill(0);
  const best = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    let gain = 0;
    for (const [v, s] of near[u])
      if (v !== parent[u]) {
        spare[u] += best[v];
        gain = Math.max(gain, spare[v] + s - best[v]);
      }
    best[u] = spare[u] + gain;
  }
  return best[1];
}

const n = data[0];
const bridges = [];
for (let i = 0; i < n - 1; i++) bridges.push(data.slice(1 + 3 * i, 4 + 3 * i));
console.log(bestRepairs(n, bridges));
