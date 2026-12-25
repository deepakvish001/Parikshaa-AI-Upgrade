const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Road j joins u[j] and v[j] with toll w[j]. Return the smallest amount from 1 to n, or -1.
function cheapestTrip(n, m, K, u, v, w) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let j = 0; j < m; j++) {
    near[u[j]].push([v[j], w[j]]);
    near[v[j]].push([u[j], w[j]]);
  }
  let best = -1;
  for (const level of new Set([0, ...w])) {
    const dist = new Array(n + 1).fill(-1);
    dist[1] = 0;
    const heap = [[0, 1]];
    while (heap.length) {
      const [d, at] = heap[0];
      const last = heap.pop();
      if (heap.length) {
        let i = 0;
        while (2 * i + 1 < heap.length) {
          let child = 2 * i + 1;
          if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++;
          if (heap[child][0] >= last[0]) break;
          heap[i] = heap[child];
          i = child;
        }
        heap[i] = last;
      }
      if (d > dist[at]) continue;
      if (at === n) break;
      for (const [to, toll] of near[at]) {
        const step = d + Math.max(0, toll - level);
        if (dist[to] < 0 || step < dist[to]) {
          dist[to] = step;
          let i = heap.length;
          heap.push(null);
          while (i > 0 && heap[(i - 1) >> 1][0] > step) {
            heap[i] = heap[(i - 1) >> 1];
            i = (i - 1) >> 1;
          }
          heap[i] = [step, to];
        }
      }
    }
    if (dist[n] < 0) return -1;
    const total = dist[n] + K * level;
    if (best < 0 || total < best) best = total;
  }
  return best;
}

const [n, m, K] = data;
const u = [], v = [], w = [];
for (let j = 0; j < m; j++) {
  u.push(data[3 + 3 * j]);
  v.push(data[4 + 3 * j]);
  w.push(data[5 + 3 * j]);
}
console.log(String(cheapestTrip(n, m, K, u, v, w)));
