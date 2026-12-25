const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0 && heap[(i - 1) >> 1][0] > item[0]) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = item;
}

function pop(heap) {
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
}

// grooves[i] is [x, y, r]. Return the length, or -1.
function shortestWalk(grooves) {
  const n = grooves.length;
  if (n === 1) return 0;
  const on = grooves.map(() => []);
  on[0].push([0, 0]);
  on[n - 1].push([0, 1]);
  let nodes = 2;
  for (let i = 0; i < n; i++) {
    const [x, y, r] = grooves[i];
    for (let j = i + 1; j < n; j++) {
      const [u, v, s] = grooves[j];
      const dx = u - x, dy = v - y;
      const dd = dx * dx + dy * dy;
      if (dd === 0 || dd < (r - s) * (r - s) || dd > (r + s) * (r + s)) continue;
      const along = dd + r * r - s * s;
      const height = Math.sqrt(4 * dd * r * r - along * along);
      for (const side of [height, -height]) {
        const px = along * dx - side * dy;
        const py = along * dy + side * dx;
        on[i].push([Math.atan2(py, px), nodes]);
        on[j].push([Math.atan2(py - 2 * dd * dy, px - 2 * dd * dx), nodes]);
        nodes++;
      }
    }
  }
  const edges = Array.from({ length: nodes }, () => []);
  for (let i = 0; i < n; i++) {
    const ring = on[i].sort((a, b) => a[0] - b[0]);
    const m = ring.length;
    for (let k = 0; k < m; k++) {
      const [a, p] = ring[(k + m - 1) % m];
      const [b, q] = ring[k];
      let turn = b - a;
      if (turn < 0) turn += 2 * Math.PI;
      const w = grooves[i][2] * turn;
      edges[p].push([q, w]);
      edges[q].push([p, w]);
    }
  }
  const dist = new Float64Array(nodes).fill(1e18);
  dist[0] = 0;
  const heap = [[0, 0]];
  while (heap.length) {
    const [d, p] = pop(heap);
    if (p === 1) return d;
    if (d > dist[p]) continue;
    for (const [q, w] of edges[p])
      if (d + w < dist[q]) {
        dist[q] = d + w;
        push(heap, [d + w, q]);
      }
  }
  return -1;
}

const grooves = [];
for (let i = 0; i < data[0]; i++) grooves.push([data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]]);
const answer = shortestWalk(grooves);
console.log(answer < 0 ? "-1" : answer.toFixed(9));
