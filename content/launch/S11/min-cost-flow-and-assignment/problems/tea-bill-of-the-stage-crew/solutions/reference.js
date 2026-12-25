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

// d[i][j] is the travel cost of hand i to stage j, or -1.
function cheapestCrew(n, m, c, d) {
  const s = n + m, t = s + 1;
  const g = Array.from({ length: n + m + 2 }, () => []);
  for (let i = 0; i < n; i++) {
    addEdge(g, s, i, 1, 0);
    for (let j = 0; j < m; j++)
      if (d[i][j] >= 0) addEdge(g, i, n + j, 1, d[i][j]);
  }
  for (let j = 0; j < m; j++)
    for (let k = 1; k <= n; k++) addEdge(g, n + j, t, 1, c[j] * (2 * k - 1));
  let total = 0;
  for (let hand = 1; hand <= n; hand++) {
    const [units, cost] = augment(g, s, t);
    if (units === 0) return -1;
    total += cost;
  }
  return total;
}

const [n, m] = data;
const c = data.slice(2, 2 + m);
const d = [];
for (let i = 0; i < n; i++) d.push(data.slice(2 + m + i * m, 2 + m + (i + 1) * m));
console.log(cheapestCrew(n, m, c, d));
