const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// offers[i] = [l, r, c]. Return the smallest total fee, or -1 when the rules cannot be kept.
function cheapestWatch(t, lo, hi, offers) {
  const source = t + 1;
  const sink = t + 2;
  const nodes = t + 3;
  const graph = Array.from({ length: nodes }, () => []);
  const link = (u, v, cap, cost) => {
    const a = { to: v, cap, cost };
    const b = { to: u, cap: 0, cost: -cost, rev: a };
    a.rev = b;
    graph[u].push(a);
    graph[v].push(b);
  };
  let need = 0;
  let before = 0;
  for (let night = 0; night <= t; night++) {
    const now = night < t ? hi[night] : 0;
    const change = now - before;
    before = now;
    if (change > 0) {
      link(source, night, change, 0);
      need += change;
    } else if (change < 0) link(night, sink, -change, 0);
    if (night < t) link(night, night + 1, hi[night] - lo[night], 0);
  }
  for (const [l, r, c] of offers) link(l - 1, r, 1, c);
  const pot = new Array(nodes).fill(0);
  let total = 0;
  while (need > 0) {
    const dist = new Array(nodes).fill(Infinity);
    const done = new Array(nodes).fill(false);
    const came = new Array(nodes);
    dist[source] = 0;
    for (;;) {
      let u = -1;
      for (let v = 0; v < nodes; v++) if (!done[v] && dist[v] < Infinity && (u < 0 || dist[v] < dist[u])) u = v;
      if (u < 0) break;
      done[u] = true;
      for (const e of graph[u]) {
        if (!e.cap) continue;
        const nd = dist[u] + pot[u] + e.cost - pot[e.to];
        if (nd < dist[e.to]) {
          dist[e.to] = nd;
          came[e.to] = e;
        }
      }
    }
    if (dist[sink] === Infinity) return -1;
    for (let u = 0; u < nodes; u++) if (dist[u] < Infinity) pot[u] += dist[u];
    let push = need;
    for (let v = sink; v !== source; v = came[v].rev.to) push = Math.min(push, came[v].cap);
    for (let v = sink; v !== source; v = came[v].rev.to) {
      came[v].cap -= push;
      came[v].rev.cap += push;
    }
    need -= push;
    total += push * (pot[sink] - pot[source]);
  }
  return total;
}

const [t, n] = data;
const offers = [];
for (let i = 0; i < n; i++) offers.push(data.slice(2 + 2 * t + 3 * i, 5 + 2 * t + 3 * i));
console.log(String(cheapestWatch(t, data.slice(2, 2 + t), data.slice(2 + t, 2 + 2 * t), offers)));
