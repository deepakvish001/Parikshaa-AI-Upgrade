const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, value) {
  let at = heap.length;
  heap.push(value);
  while (at > 0) {
    const up = (at - 1) >> 1;
    if (heap[up] >= value) break;
    heap[at] = heap[up];
    at = up;
  }
  heap[at] = value;
}

function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top;
  let at = 0;
  while (2 * at + 1 < heap.length) {
    let child = 2 * at + 1;
    if (child + 1 < heap.length && heap[child + 1] > heap[child]) child++;
    if (heap[child] <= last) break;
    heap[at] = heap[child];
    at = child;
  }
  heap[at] = last;
  return top;
}

// d[i], c[i], r[i]: minutes, cut-off and regular flag of lot i+1. Return the count, or -1.
function mostSold(d, c, r) {
  const lots = c.map((cut, i) => [cut, d[i], r[i]]).sort((a, b) => a[0] - b[0]);
  const optional = [];
  let total = 0;
  let kept = 0;
  for (const [cut, need, regular] of lots) {
    total += need;
    kept++;
    if (regular === 0) push(optional, need);
    while (total > cut) {
      if (optional.length === 0) return -1;
      total -= pop(optional);
      kept--;
    }
  }
  return kept;
}

const n = data[0];
console.log(mostSold(data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1), data.slice(2 * n + 1)));
