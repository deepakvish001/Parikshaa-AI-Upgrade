const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function shortestRound(n, roads) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of roads) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const dist = new Int32Array(n + 1).fill(-1);
  const first = new Int32Array(n + 1);
  const order = [1];
  dist[1] = 0;
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    for (const v of adj[u]) {
      if (dist[v] < 0) {
        dist[v] = dist[u] + 1;
        first[v] = u === 1 ? v : first[u];
        order.push(v);
      }
    }
  }
  let best = -1;
  for (const [u, v] of roads) {
    if (u !== 1 && v !== 1 && first[u] && first[v] && first[u] !== first[v]) {
      const length = dist[u] + dist[v] + 1;
      if (best < 0 || length < best) best = length;
    }
  }
  return best;
}

const n = data[0];
const roads = [];
for (let i = 0; i < data[1]; i++) roads.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(shortestRound(n, roads));
