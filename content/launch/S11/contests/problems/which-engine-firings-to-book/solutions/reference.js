const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// offers[j] = [l, r, v]. Return the largest total, or null when the limits cannot be met.
function bestIncome(lo, hi, offers) {
  const days = lo.length, n = offers.length;
  if (lo.some((x) => x > n)) return null;
  const source = days + 1, sink = days + 2, size = days + 3;
  const graph = Array.from({ length: size }, () => []);
  const add = (a, b, cap, cost) => {
    graph[a].push({ to: b, cap, cost, rev: graph[b].length });
    graph[b].push({ to: a, cap: 0, cost: -cost, rev: graph[a].length - 1 });
  };
  const extra = new Array(days + 1).fill(0);
  extra[0] += n;
  extra[days] -= n;
  for (let d = 0; d < days; d++) {
    const top = Math.min(hi[d], n);
    add(d, d + 1, top - lo[d], 0);
    extra[d] -= n - top;
    extra[d + 1] += n - top;
  }
  for (const [l, r, v] of offers) add(l - 1, r, 1, -v);
  let need = 0;
  for (let x = 0; x <= days; x++) {
    if (extra[x] > 0) {
      add(source, x, extra[x], 0);
      need += extra[x];
    } else if (extra[x] < 0) add(x, sink, -extra[x], 0);
  }
  const pot = new Array(size).fill(Infinity);
  pot[source] = 0;
  for (let step = -1; step <= days; step++) {
    const x = step < 0 ? source : step;
    for (const e of graph[x]) if (e.cap > 0) pot[e.to] = Math.min(pot[e.to], pot[x] + e.cost);
  }
  for (let x = 0; x < size; x++) if (pot[x] === Infinity) pot[x] = 0;
  let total = 0;
  while (need > 0) {
    const dist = new Array(size).fill(Infinity), done = new Array(size).fill(false);
    const from = new Array(size), via = new Array(size);
    dist[source] = 0;
    for (;;) {
      let x = -1;
      for (let y = 0; y < size; y++) if (!done[y] && dist[y] < Infinity && (x < 0 || dist[y] < dist[x])) x = y;
      if (x < 0) break;
      done[x] = true;
      for (const e of graph[x]) {
        const far = dist[x] + e.cost + pot[x] - pot[e.to];
        if (e.cap > 0 && far < dist[e.to]) {
          dist[e.to] = far;
          from[e.to] = x;
          via[e.to] = e;
        }
      }
    }
    if (dist[sink] === Infinity) return null;
    for (let x = 0; x < size; x++) if (dist[x] < Infinity) pot[x] += dist[x];
    let send = need;
    for (let x = sink; x !== source; x = from[x]) send = Math.min(send, via[x].cap);
    for (let x = sink; x !== source; x = from[x]) {
      via[x].cap -= send;
      graph[x][via[x].rev].cap += send;
    }
    need -= send;
    total += send * (pot[sink] - pot[source]);
  }
  return 0 - total;
}

const [days, n] = data;
const lo = data.slice(2, 2 + days), hi = data.slice(2 + days, 2 + 2 * days);
const offers = [];
for (let j = 0; j < n; j++) offers.push(data.slice(2 + 2 * days + 3 * j, 5 + 2 * days + 3 * j));
const answer = bestIncome(lo, hi, offers);
console.log(answer === null ? "IMPOSSIBLE" : String(answer));
