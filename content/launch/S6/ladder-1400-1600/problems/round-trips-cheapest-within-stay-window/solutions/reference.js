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
function cheapestTrips(K, lo, hi, a, b) {
  const n = a.length;
  const table = [Int32Array.from({ length: n }, (_, i) => i)];
  for (let half = 1; 2 * half <= n; half *= 2) {
    const last = table[table.length - 1];
    const next = new Int32Array(n - 2 * half + 1);
    for (let i = 0; i < next.length; i++) next[i] = b[last[i]] <= b[last[i + half]] ? last[i] : last[i + half];
    table.push(next);
  }
  const heap = [];
  const offer = (i, left, right) => {
    if (left > right) return;
    const level = 31 - Math.clz32(right - left + 1);
    const x = table[level][left];
    const y = table[level][right - (1 << level) + 1];
    const j = b[x] <= b[y] ? x : y;
    push(heap, [a[i] + b[j], i, j, left, right]);
  };
  for (let i = 0; i < n; i++) offer(i, i + lo, Math.min(n - 1, i + hi));
  const prices = [];
  while (heap.length > 0 && prices.length < K) {
    const [price, i, j, left, right] = pop(heap);
    prices.push(price);
    offer(i, left, j - 1);
    offer(i, j + 1, right);
  }
  return prices.length > 0 ? prices : [-1];
}

const [n, K, lo, hi] = data;
console.log(cheapestTrips(K, lo, hi, data.slice(4, 4 + n), data.slice(4 + n, 4 + 2 * n)).join(" "));
