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

// c[t - 1] floors are free on day t; request i wants days l[i]..r[i] for fee[i].
function bestBookings(d, k, c, l, r, fee) {
  const s = d + 1, t = d + 2;
  const g = Array.from({ length: d + 3 }, () => []);
  let before = 0;
  for (let day = 0; day <= d; day++) {
    const now = day < d ? c[day] : 0;
    const change = now - before;
    before = now;
    if (change > 0) addEdge(g, s, day, change, 0);
    else if (change < 0) addEdge(g, day, t, -change, 0);
    if (day < d) addEdge(g, day, day + 1, 1000, 0);
  }
  for (let i = 0; i < k; i++) addEdge(g, l[i] - 1, r[i], 1, -fee[i]);
  let total = 0;
  for (;;) {
    const [units, cost] = augment(g, s, t);
    if (units === 0) return total;
    total -= units * cost;
  }
}

const [d, k] = data;
const c = data.slice(2, 2 + d);
const l = [], r = [], fee = [];
for (let i = 0; i < k; i++) {
  l.push(data[2 + d + 3 * i]);
  r.push(data[3 + d + 3 * i]);
  fee.push(data[4 + d + 3 * i]);
}
console.log(bestBookings(d, k, c, l, r, fee));
