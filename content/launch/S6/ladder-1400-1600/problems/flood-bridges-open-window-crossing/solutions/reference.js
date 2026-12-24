const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(h, item) {
  let i = h.length;
  h.push(item);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (h[p][0] <= item[0]) break;
    h[i] = h[p];
    i = p;
  }
  h[i] = item;
}

function pop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let c = 2 * i + 1;
    if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++;
    if (h[c][0] >= last[0]) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = last;
  return top;
}
// bridges[i] is [u, v, w, a, b].
function earliestArrival(n, bridges) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w, a, b] of bridges) {
    if (w > a) continue;
    near[u].push([v, w, a, b]);
    near[v].push([u, w, a, b]);
  }
  const best = new Array(n + 1).fill(-1);
  const heap = [[0, 1]];
  while (heap.length > 0) {
    const [t, u] = pop(heap);
    if (best[u] >= 0) continue;
    best[u] = t;
    for (const [v, w, a, b] of near[u]) {
      if (best[v] >= 0) continue;
      const r = t % (a + b);
      const start = r + w <= a ? t : t - r + a + b;
      push(heap, [start + w, v]);
    }
  }
  return best[n];
}

const n = data[0];
const m = data[1];
const bridges = [];
for (let i = 0; i < m; i++) bridges.push(data.slice(2 + 5 * i, 7 + 5 * i));
console.log(earliestArrival(n, bridges));
