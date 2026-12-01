const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// A min-heap of lump weights. Weights and the total stay below 2^53, so numbers are exact.
function heapPush(h, x) {
  h.push(x);
  let i = h.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (h[p] <= h[i]) break;
    [h[i], h[p]] = [h[p], h[i]];
    i = p;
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
      if (l < h.length && h[l] < h[best]) best = l;
      if (r < h.length && h[r] < h[best]) best = r;
      if (best === i) break;
      [h[i], h[best]] = [h[best], h[i]];
      i = best;
    }
  }
  return top;
}

function minPressCost(w, k) {
  const n = w.length;
  const h = [];
  for (const x of w) heapPush(h, x);
  // Pad with empty lumps until (count - 1) is a multiple of k - 1.
  const r = (n - 1) % (k - 1);
  if (r !== 0) for (let p = 0; p < k - 1 - r; p++) heapPush(h, 0);
  let total = 0;
  while (h.length > 1) {
    let press = 0;
    for (let t = 0; t < k; t++) press += heapPop(h);
    total += press;
    heapPush(h, press);
  }
  return total;
}

const n = data[0], k = data[1];
process.stdout.write(String(minPressCost(data.slice(2, 2 + n), k)) + "\n");
