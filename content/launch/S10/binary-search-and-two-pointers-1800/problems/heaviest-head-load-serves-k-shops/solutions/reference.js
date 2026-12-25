const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function largestLoad(n, k, T, shops, lanes) {
  const roads = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, len, cap] of lanes) {
    roads[u].push([v, len, cap]);
    roads[v].push([u, len, cap]);
  }
  const farAll = (x) => {
    const dist = new Float64Array(n + 1).fill(Infinity);
    const heap = [[0, 1]];
    dist[1] = 0;
    while (heap.length) {
      const [d, at] = heap[0];
      const last = heap.pop();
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
      if (d > dist[at]) continue;
      for (const [to, len, cap] of roads[at]) {
        if (cap < x || d + len >= dist[to]) continue;
        dist[to] = d + len;
        let i = heap.length;
        heap.push(null);
        while (i && heap[(i - 1) >> 1][0] > dist[to]) {
          heap[i] = heap[(i - 1) >> 1];
          i = (i - 1) >> 1;
        }
        heap[i] = [dist[to], to];
      }
    }
    return dist;
  };
  const back = farAll(1);
  const values = lanes.map((l) => l[3]).sort((a, b) => a - b);
  let low = 0, high = values.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    const out = farAll(values[mid]);
    const costs = [];
    for (const p of shops) if (out[p] < Infinity) costs.push(out[p] + back[p]);
    costs.sort((a, b) => a - b);
    let walk = 0;
    for (let i = 0; i < Math.min(k, costs.length); i++) walk += costs[i];
    if (costs.length >= k && walk <= T) low = mid + 1;
    else high = mid;
  }
  return low ? values[low - 1] : -1;
}

const n = data[0], m = data[1], s = data[2], k = data[3], T = data[4];
const lanes = [];
for (let j = 0, at = 5 + s; j < m; j++, at += 4) lanes.push(data.slice(at, at + 4));
console.log(largestLoad(n, k, T, data.slice(5, 5 + s), lanes));
