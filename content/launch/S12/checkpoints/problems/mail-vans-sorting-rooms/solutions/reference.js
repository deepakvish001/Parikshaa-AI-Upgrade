const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rooms[v] = [s, o, c]; vans[i] = [f, p, r, route, drive], offices counted from 0. Return the minute or -1.
function earliestArrival(n, start, goal, begin, rooms, vans) {
  const finish = (v, t) => {
    const [s, o, c] = rooms[v];
    if (s === 0) return t;
    const width = c - o;
    const target = Math.floor(t / 1440) * width + Math.min(Math.max((t % 1440) - o, 0), width) + s;
    const days = Math.floor((target - 1) / width);
    return days * 1440 + o + target - days * width;
  };
  const stops = [], legs = [];
  const boards = Array.from({ length: n }, () => []);
  for (const [f, p, r, route, drive] of vans) {
    let offset = 0;
    for (let x = 0; x < route.length; x++) {
      const last = x === route.length - 1;
      if (!last) {
        boards[route[x]].push([stops.length, f + offset, p, r]);
        offset += drive[x];
      }
      stops.push(route[x]);
      legs.push(last ? 0 : drive[x]);
    }
  }
  const dist = new Array(n + stops.length).fill(-1);
  const heap = [];
  const relax = (node, t) => {
    if (dist[node] >= 0 && t >= dist[node]) return;
    dist[node] = t;
    let i = heap.length;
    heap.push(null);
    while (i > 0 && heap[(i - 1) >> 1][0] > t) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = [t, node];
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      let i = 0;
      while (2 * i + 1 < heap.length) {
        let c = 2 * i + 1;
        if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
        if (heap[c][0] >= last[0]) break;
        heap[i] = heap[c];
        i = c;
      }
      heap[i] = last;
    }
    return top;
  };
  relax(start, begin);
  while (heap.length) {
    const [t, node] = pop();
    if (t !== dist[node]) continue;
    if (node === goal) return t;
    if (node < n) {
      const ready = finish(node, t);
      for (const [e, first, p, r] of boards[node]) {
        const j = Math.max(0, Math.ceil((ready - first) / p));
        if (j < r) relax(n + e + 1, first + j * p + legs[e]);
      }
    } else {
      const e = node - n;
      relax(stops[e], t);
      if (legs[e]) relax(node + 1, t + legs[e]);
    }
  }
  return -1;
}

let at = 0;
const next = () => data[at++];
const n = next(), m = next(), start = next(), goal = next(), begin = next();
const rooms = [];
for (let v = 0; v < n; v++) rooms.push([next(), next(), next()]);
const vans = [];
for (let i = 0; i < m; i++) {
  const k = next(), f = next(), p = next(), r = next();
  const route = [], drive = [];
  for (let x = 0; x < k; x++) route.push(next() - 1);
  for (let x = 0; x + 1 < k; x++) drive.push(next());
  vans.push([f, p, r, route, drive]);
}
console.log(earliestArrival(n, start - 1, goal - 1, begin, rooms, vans));
