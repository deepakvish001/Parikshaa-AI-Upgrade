const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(h, x) {
  let i = h.length;
  h.push(x);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (h[p] <= x) break;
    h[i] = h[p];
    i = p;
  }
  h[i] = x;
}

function pop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let c = 2 * i + 1;
    if (c + 1 < h.length && h[c + 1] < h[c]) c++;
    if (h[c] >= last) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = last;
  return top;
}
function bestProfit(f, price) {
  const heap = [];
  let profit = 0;
  for (const p of price) {
    if (heap.length > 0 && heap[0] < p - f) {
      profit += p - f - pop(heap);
      push(heap, p - f);
    }
    push(heap, p);
  }
  return profit;
}

console.log(bestProfit(data[1], data.slice(2, 2 + data[0])));
