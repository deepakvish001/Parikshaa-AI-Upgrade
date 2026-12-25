const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// routes holds the pairs [a, b]. Return the smallest distance, or -1.
function closestCounters(n, routes, counters) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of routes) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const d = new Int32Array(n + 1).fill(-1);
  const owner = new Int32Array(n + 1);
  for (const s of counters) {
    d[s] = 0;
    owner[s] = s;
  }
  const queue = counters.slice();
  for (let at = 0; at < queue.length; at++) {
    const u = queue[at];
    for (const v of adj[u]) {
      if (d[v] < 0) {
        d[v] = d[u] + 1;
        owner[v] = owner[u];
        queue.push(v);
      }
    }
  }
  let best = -1;
  for (const [a, b] of routes) {
    if (owner[a] && owner[b] && owner[a] !== owner[b]) {
      const total = d[a] + d[b] + 1;
      if (best < 0 || total < best) best = total;
    }
  }
  return best;
}

const [n, m, k] = data;
const counters = data.slice(3, 3 + k);
const routes = [];
for (let i = 0; i < m; i++) routes.push([data[3 + k + 2 * i], data[4 + k + 2 * i]]);
console.log(closestCounters(n, routes, counters));
