const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0) {
    const up = (i - 1) >> 1;
    if (heap[up][0] <= item[0]) break;
    heap[i] = heap[up];
    i = up;
  }
  heap[i] = item;
}

function pop(heap) {
  const top = heap[0], last = heap.pop();
  if (!heap.length) return top;
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let c = 2 * i + 1;
    if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
    if (heap[c][0] >= last[0]) break;
    heap[i] = heap[c];
    i = c;
  }
  heap[i] = last;
  return top;
}

// lane i joins a[i] and b[i], costs len[i] and needs rail height h[i]. Return the least effort or -1.
function cheapestTrip(n, a, b, len, h, up, down) {
  if (n === 1) return 0;
  const m = a.length, big = 2000000;
  const raw = new Float64Array(2 * m);
  for (let i = 0; i < m; i++) {
    raw[2 * i] = a[i] * big + h[i];
    raw[2 * i + 1] = b[i] * big + h[i];
  }
  raw.sort();
  const all = [], ident = new Map();
  for (const key of raw)
    if (!ident.has(key)) {
      ident.set(key, all.length);
      all.push(key);
    }
  const near = all.map(() => []);
  for (let i = 0; i < m; i++) {
    const p = ident.get(a[i] * big + h[i]), q = ident.get(b[i] * big + h[i]);
    near[p].push([q, len[i]]);
    near[q].push([p, len[i]]);
  }
  const stall = (x) => Math.floor(all[x] / big);
  for (let i = 0; i + 1 < all.length; i++)
    if (stall(i) === stall(i + 1)) {
      const gap = all[i + 1] - all[i];
      near[i].push([i + 1, gap * up]);
      near[i + 1].push([i, gap * down]);
    }
  const dist = new Array(all.length).fill(Infinity), heap = [];
  for (let i = 0; i < all.length; i++)
    if (stall(i) === 1) {
      dist[i] = 0;
      push(heap, [0, i]);
    }
  while (heap.length) {
    const [d, x] = pop(heap);
    if (d > dist[x]) continue;
    if (stall(x) === n) return d;
    for (const [y, cost] of near[x])
      if (d + cost < dist[y]) {
        dist[y] = d + cost;
        push(heap, [dist[y], y]);
      }
  }
  return -1;
}

const [n, m, up, down] = data;
const a = [], b = [], len = [], h = [];
for (let i = 0; i < m; i++) {
  a.push(data[4 + 4 * i]);
  b.push(data[5 + 4 * i]);
  len.push(data[6 + 4 * i]);
  h.push(data[7 + 4 * i]);
}
console.log(cheapestTrip(n, a, b, len, h, up, down));
