const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function addEdge(g, u, v, cap, cost) {
  g[u].push([v, cap, cost, g[v].length]);
  g[v].push([u, 0, -cost, g[u].length - 1]);
}

function augment(g, s, t, limit = Infinity) {
  const dist = new Array(g.length).fill(Infinity);
  const back = new Array(g.length).fill(null);
  const waiting = new Array(g.length).fill(false);
  const queue = [s];
  dist[s] = 0;
  for (let at = 0; at < queue.length; at++) {
    const u = queue[at];
    waiting[u] = false;
    for (const e of g[u]) {
      const v = e[0];
      if (e[1] > 0 && dist[u] + e[2] < dist[v]) {
        dist[v] = dist[u] + e[2];
        back[v] = e;
        if (!waiting[v]) { waiting[v] = true; queue.push(v); }
      }
    }
  }
  if (dist[t] >= limit) return [0, 0];
  let push = Infinity;
  for (let v = t; v !== s; v = g[v][back[v][3]][0]) push = Math.min(push, back[v][1]);
  for (let v = t; v !== s; v = g[v][back[v][3]][0]) {
    back[v][1] -= push;
    g[v][back[v][3]][1] += push;
  }
  return [push, dist[t]];
}

// Passage i points from u[i] to v[i]; turning it costs w[i].
function cheapestFlips(n, m, u, v, w) {
  const diff = new Array(n + 1).fill(0);
  for (let i = 0; i < m; i++) {
    diff[u[i]]++;
    diff[v[i]]--;
  }
  if (diff.some((x) => x % 2 !== 0)) return -1;
  const s = 0, t = n + 1;
  const g = Array.from({ length: n + 2 }, () => []);
  for (let i = 0; i < m; i++) addEdge(g, u[i], v[i], 1, w[i]);
  for (let x = 1; x <= n; x++) {
    if (diff[x] > 0) addEdge(g, s, x, diff[x] / 2, 0);
    else if (diff[x] < 0) addEdge(g, x, t, -diff[x] / 2, 0);
  }
  let total = 0;
  for (;;) {
    const [units, cost] = augment(g, s, t);
    if (units === 0) return total;
    total += units * cost;
  }
}

const [n, m] = data;
const u = [], v = [], w = [];
for (let i = 0; i < m; i++) {
  u.push(data[2 + 3 * i]);
  v.push(data[3 + 3 * i]);
  w.push(data[4 + 3 * i]);
}
console.log(cheapestFlips(n, m, u, v, w));
