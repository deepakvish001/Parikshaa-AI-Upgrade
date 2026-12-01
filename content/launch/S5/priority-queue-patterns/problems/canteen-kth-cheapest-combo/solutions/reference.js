const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// A min-heap of [price, i, j]: row i is a[i] + b[0], a[i] + b[1], ...
// Prices reach 3 * 10^9, far below 2^53, so plain numbers are exact.
function less(x, y) {
  if (x[0] !== y[0]) return x[0] < y[0];
  if (x[1] !== y[1]) return x[1] < y[1];
  return x[2] < y[2];
}

function siftDown(heap, i) {
  const n = heap.length;
  for (;;) {
    const l = 2 * i + 1, r = l + 1;
    let best = i;
    if (l < n && less(heap[l], heap[best])) best = l;
    if (r < n && less(heap[r], heap[best])) best = r;
    if (best === i) return;
    [heap[i], heap[best]] = [heap[best], heap[i]];
    i = best;
  }
}

function kthCheapest(a, b, k) {
  a.sort((x, y) => x - y);
  b.sort((x, y) => x - y);
  const n = a.length, m = b.length;
  const heap = [];
  for (let i = 0; i < n && i < k; i++) heap.push([a[i] + b[0], i, 0]);
  for (let i = (heap.length >> 1) - 1; i >= 0; i--) siftDown(heap, i);
  for (let taken = 1; taken <= k; taken++) {
    if (taken === k) return heap[0][0];
    const [, i, j] = heap[0];
    if (j + 1 < m) {
      // Replace the top by the next item of the same row, then sift it down.
      heap[0] = [a[i] + b[j + 1], i, j + 1];
    } else {
      // The row is used up: move the last item to the top.
      const last = heap.pop();
      if (heap.length > 0) heap[0] = last;
    }
    siftDown(heap, 0);
  }
  return -1;
}

const n = data[0], m = data[1], k = data[2];
const a = data.slice(3, 3 + n);
const b = data.slice(3 + n, 3 + n + m);
process.stdout.write(String(kthCheapest(a, b, k)) + "\n");
