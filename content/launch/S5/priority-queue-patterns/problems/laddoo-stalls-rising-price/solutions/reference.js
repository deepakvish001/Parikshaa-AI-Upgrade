const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);

// A min-heap of [current price, stall]. Prices stay below 2^53, so they are plain numbers,
// but the total can pass 2^53 (about 9 * 10^15), so it is a BigInt.
function smaller(x, y) {
  if (x[0] !== y[0]) return x[0] < y[0];
  return x[1] < y[1];
}

function siftDown(heap, i) {
  const n = heap.length;
  for (;;) {
    const l = 2 * i + 1, r = l + 1;
    let best = i;
    if (l < n && smaller(heap[l], heap[best])) best = l;
    if (r < n && smaller(heap[r], heap[best])) best = r;
    if (best === i) return;
    [heap[i], heap[best]] = [heap[best], heap[i]];
    i = best;
  }
}

function minCost(a, d, k) {
  const heap = a.map((p, i) => [p, i]);
  for (let i = (heap.length >> 1) - 1; i >= 0; i--) siftDown(heap, i);
  let total = 0n;
  for (let step = 0; step < k; step++) {
    // The top is the cheapest laddoo. Buy it, raise that stall's price, and sift it down.
    total += BigInt(heap[0][0]);
    heap[0][0] += d[heap[0][1]];
    siftDown(heap, 0);
  }
  return total;
}

const n = Number(data[0]), k = Number(data[1]);
const a = data.slice(2, 2 + n).map(Number);
const d = data.slice(2 + n, 2 + 2 * n).map(Number);
process.stdout.write(minCost(a, d, k).toString() + "\n");
