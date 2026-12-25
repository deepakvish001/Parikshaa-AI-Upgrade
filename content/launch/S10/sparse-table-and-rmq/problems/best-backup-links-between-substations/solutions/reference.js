const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, e) {
  let at = heap.length;
  heap.push(e);
  while (at > 0) {
    const up = (at - 1) >> 1;
    if (heap[up][0] >= e[0]) break;
    heap[at] = heap[up];
    at = up;
  }
  heap[at] = e;
}

function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top;
  let at = 0;
  while (2 * at + 1 < heap.length) {
    let child = 2 * at + 1;
    if (child + 1 < heap.length && heap[child + 1][0] > heap[child][0]) child++;
    if (heap[child][0] <= last[0]) break;
    heap[at] = heap[child];
    at = child;
  }
  heap[at] = last;
  return top;
}

// Return the largest total worth of exactly k different links.
function bestLinks(a, d, c, k) {
  const n = a.length;
  const tail = a.map((x, j) => x - c * j);
  const better = (x, y) => (tail[x] >= tail[y] ? x : y);
  const table = [Int32Array.from(a, (_, j) => j)];
  for (let half = 1; 2 * half <= n; half *= 2) {
    const prev = table[table.length - 1];
    const row = new Int32Array(prev.length - half);
    for (let i = 0; i < row.length; i++) row[i] = better(prev[i], prev[i + half]);
    table.push(row);
  }
  const heap = [];
  const add = (i, lo, hi) => {
    const level = 31 - Math.clz32(hi - lo + 1);
    const m = better(table[level][lo], table[level][hi - (1 << level) + 1]);
    push(heap, [a[i] + c * i + tail[m], i, lo, hi, m]);
  };
  for (let i = 0; i + 1 < n; i++) add(i, i + 1, Math.min(n - 1, i + d));
  let total = 0;
  for (let t = 0; t < k; t++) {
    const [value, i, lo, hi, m] = pop(heap);
    total += value;
    if (lo < m) add(i, lo, m - 1);
    if (m < hi) add(i, m + 1, hi);
  }
  return total;
}

const [n, d, c, k] = data;
console.log(String(bestLinks(data.slice(4, 4 + n), d, c, k)));
