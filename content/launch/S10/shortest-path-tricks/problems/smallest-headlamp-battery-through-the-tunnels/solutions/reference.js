const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (heap[p][0] <= item[0]) break;
    heap[i] = heap[p];
    i = p;
  }
  heap[i] = item;
}

function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length > 0) {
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
}

// rooms lists the charging junctions, tunnels[i] is [u, v, len]. Return the smallest B, or -1.
function smallestBattery(n, rooms, tunnels, limit) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of tunnels) {
    near[u].push([v, w]);
    near[v].push([u, w]);
  }
  const stops = [...new Set([1, n, ...rooms])];
  const count = stops.length;
  const goal = n === 1 ? 0 : 1;
  const rows = stops.map((start) => {
    const dist = new Array(n + 1).fill(limit + 1);
    dist[start] = 0;
    const heap = [[0, start]];
    while (heap.length > 0) {
      const [d, x] = pop(heap);
      if (d > dist[x]) continue;
      for (const [y, w] of near[x]) {
        if (d + w < dist[y]) {
          dist[y] = d + w;
          push(heap, [dist[y], y]);
        }
      }
    }
    return stops.map((t) => dist[t]);
  });
  const reaches = (battery) => {
    const best = new Array(count).fill(limit + 1);
    const done = new Array(count).fill(false);
    best[0] = 0;
    for (;;) {
      let x = -1;
      for (let i = 0; i < count; i++) if (!done[i] && (x < 0 || best[i] < best[x])) x = i;
      if (x < 0 || best[x] > limit) return false;
      if (x === goal) return true;
      done[x] = true;
      for (let y = 0; y < count; y++) {
        const step = rows[x][y];
        if (!done[y] && step <= battery && best[x] + step < best[y]) best[y] = best[x] + step;
      }
    }
  };
  const values = rows.flat().filter((d) => d <= limit).sort((a, b) => a - b);
  if (!reaches(values[values.length - 1])) return -1;
  let lo = 0;
  let hi = values.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (reaches(values[mid])) hi = mid;
    else lo = mid + 1;
  }
  return values[lo];
}

const [n, m, limit, k] = data;
const rooms = data.slice(4, 4 + k);
const tunnels = [];
for (let i = 0; i < m; i++) tunnels.push(data.slice(4 + k + 3 * i, 7 + k + 3 * i));
console.log(smallestBattery(n, rooms, tunnels, limit));
