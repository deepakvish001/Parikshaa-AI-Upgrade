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

// Actor i needs a[i] dresses, dress j needs b[j] actors; w[i][j] is a time.
function cheapestTrials(n, m, a, b, w) {
  if (a.some((x) => x > m) || b.some((x) => x > n)) return -1;
  const bonus = 1000000;
  const s = n + m, t = s + 1;
  const g = Array.from({ length: n + m + 2 }, () => []);
  let total = 0;
  for (let i = 0; i < n; i++) {
    addEdge(g, s, i, a[i], -bonus);
    addEdge(g, s, i, m - a[i], 0);
    total += bonus * a[i];
    for (let j = 0; j < m; j++) addEdge(g, i, n + j, 1, w[i][j]);
  }
  for (let j = 0; j < m; j++) {
    addEdge(g, n + j, t, b[j], -bonus);
    addEdge(g, n + j, t, n - b[j], 0);
    total += bonus * b[j];
  }
  for (;;) {
    const [units, cost] = augment(g, s, t, 0);
    if (units === 0) return total;
    total += units * cost;
  }
}

const [n, m] = data;
const a = data.slice(2, 2 + n);
const b = data.slice(2 + n, 2 + n + m);
const w = [];
for (let i = 0; i < n; i++) w.push(data.slice(2 + n + m + i * m, 2 + n + m + (i + 1) * m));
console.log(cheapestTrials(n, m, a, b, w));
