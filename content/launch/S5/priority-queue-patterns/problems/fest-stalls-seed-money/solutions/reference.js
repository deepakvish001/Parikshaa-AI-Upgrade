const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// A max-heap of profits. Money stays below about 10^14, far below 2^53: numbers are exact.
function heapPush(h, x) {
  h.push(x);
  let i = h.length - 1;
  while (i > 0) {
    const q = (i - 1) >> 1;
    if (h[q] >= h[i]) break;
    [h[i], h[q]] = [h[q], h[i]];
    i = q;
  }
}

function heapPop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length > 0) {
    h[0] = last;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1, r = l + 1;
      let best = i;
      if (l < h.length && h[l] > h[best]) best = l;
      if (r < h.length && h[r] > h[best]) best = r;
      if (best === i) break;
      [h[i], h[best]] = [h[best], h[i]];
      i = best;
    }
  }
  return top;
}

function bestMoney(c, p, k, w) {
  const n = c.length;
  const order = Array.from({ length: n }, (_, i) => i).sort((x, y) => c[x] - c[y]);
  const heap = [];
  let ptr = 0;
  for (let r = 0; r < k; r++) {
    while (ptr < n && c[order[ptr]] <= w) heapPush(heap, p[order[ptr++]]); // unlock
    if (heap.length === 0) break; // nothing can be started, now or later
    w += heapPop(heap);
  }
  return w;
}

const n = data[0], k = data[1], w = data[2];
const c = data.slice(3, 3 + n);
const p = data.slice(3 + n, 3 + 2 * n);
process.stdout.write(String(bestMoney(c, p, k, w)) + "\n");
