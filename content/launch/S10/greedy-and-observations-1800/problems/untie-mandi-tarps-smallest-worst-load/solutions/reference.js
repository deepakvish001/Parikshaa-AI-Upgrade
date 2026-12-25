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

// Stalls are 1..n, h[i - 1] is stall i; each sheet is [u, v, w]. Return the smallest worst load.
function worstLoad(h, sheets) {
  const n = h.length;
  const near = Array.from({ length: n + 1 }, () => []);
  const load = [0, ...h];
  for (const [u, v, w] of sheets) {
    near[u].push([v, w]);
    near[v].push([u, w]);
    load[u] += w;
    load[v] += w;
  }
  const heap = [];
  for (let i = 1; i <= n; i++) push(heap, [load[i], i]);
  const closed = new Uint8Array(n + 1);
  let worst = 0;
  while (heap.length > 0) {
    const [now, i] = pop(heap);
    if (closed[i]) continue;
    closed[i] = 1;
    worst = Math.max(worst, now);
    for (const [j, w] of near[i]) {
      if (closed[j]) continue;
      load[j] -= w;
      push(heap, [load[j], j]);
    }
  }
  return worst;
}

const n = data[0];
const m = data[1];
const h = data.slice(2, 2 + n);
const sheets = [];
for (let j = 0; j < m; j++) sheets.push([data[2 + n + 3 * j], data[3 + n + 3 * j], data[4 + n + 3 * j]]);
console.log(String(worstLoad(h, sheets)));
