const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// A max-heap of the k closest so far, in an array. a is "bigger" than b when its distance is
// bigger, or the distance is equal and its roll number is bigger.
function bigger(a, b) {
  if (a[0] !== b[0]) return a[0] > b[0];
  return a[1] > b[1];
}

function heapPush(heap, x) {
  heap.push(x);
  let i = heap.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (!bigger(heap[i], heap[p])) break;
    [heap[i], heap[p]] = [heap[p], heap[i]];
    i = p;
  }
}

function heapPop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length > 0) {
    heap[0] = last;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1, r = l + 1;
      let best = i;
      if (l < heap.length && bigger(heap[l], heap[best])) best = l;
      if (r < heap.length && bigger(heap[r], heap[best])) best = r;
      if (best === i) break;
      [heap[i], heap[best]] = [heap[best], heap[i]];
      i = best;
    }
  }
  return top;
}

// Distances reach 3 * 10^9, far below 2^53, so plain numbers are exact.
function closestK(h, T, k) {
  const heap = [];
  for (let i = 0; i < h.length; i++) {
    heapPush(heap, [Math.abs(h[i] - T), i + 1]);
    if (heap.length > k) heapPop(heap);
  }
  const ans = new Array(heap.length);
  for (let j = ans.length - 1; j >= 0; j--) ans[j] = heapPop(heap)[1];
  return ans;
}

const n = data[0], k = data[1], T = data[2];
const h = data.slice(3, 3 + n);
process.stdout.write(closestK(h, T, k).join(" ") + "\n");
