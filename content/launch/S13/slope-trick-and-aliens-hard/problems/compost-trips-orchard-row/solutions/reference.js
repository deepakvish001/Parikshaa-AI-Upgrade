const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function heapPush(heap, x) {
  let i = heap.length;
  heap.push(x);
  while (i > 0) {
    const up = (i - 1) >> 1;
    if (heap[up] <= x) break;
    heap[i] = heap[up];
    i = up;
  }
  heap[i] = x;
}

function heapPop(heap) {
  const top = heap[0];
  const x = heap.pop();
  const size = heap.length;
  if (size === 0) return top;
  let i = 0;
  while (2 * i + 1 < size) {
    let j = 2 * i + 1;
    if (j + 1 < size && heap[j + 1] < heap[j]) j++;
    if (heap[j] >= x) break;
    heap[i] = heap[j];
    i = j;
  }
  heap[i] = x;
  return top;
}

// What the total gain loses each time one segment is given up, at height h.
function levelLosses(n, a, w, h, gains) {
  const run = [];
  for (let i = 0; i < n; i++) {
    const v = a[i] >= h ? w[i] : -w[i];
    const last = run.length - 1;
    if (last >= 0 && run[last] > 0 === v > 0) run[last] += v;
    else if (last >= 0 || v > 0) run.push(v);
  }
  if (run[run.length - 1] < 0) run.pop();
  const m = run.length;
  const before = [], after = [], alive = [], heap = [];
  for (let i = 0; i < m; i++) {
    before.push(i - 1);
    after.push(i + 1);
    alive.push(true);
    heapPush(heap, Math.abs(run[i]) * m + i);
  }
  let left = (m + 1) / 2;
  while (left > 0) {
    const code = heapPop(heap);
    const i = code % m;
    const size = (code - i) / m;
    if (!alive[i] || Math.abs(run[i]) !== size) continue;
    gains.push(size);
    left--;
    const x = before[i], y = after[i];
    if (x < 0 || y >= m) {
      // an end run: it goes away together with the gap next to it
      alive[i] = false;
      if (y < m) {
        alive[y] = false;
        before[after[y]] = -1;
      } else if (x >= 0) {
        alive[x] = false;
        after[before[x]] = m;
      }
      continue;
    }
    run[i] += run[x] + run[y];
    alive[x] = alive[y] = false;
    before[i] = before[x];
    after[i] = after[y];
    if (before[i] >= 0) after[before[i]] = i;
    if (after[i] < m) before[after[i]] = i;
    heapPush(heap, Math.abs(run[i]) * m + i);
  }
}

// Return the least loss for every number in trips.
function leastLosses(n, a, w, trips) {
  const gains = [];
  let top = 0, total = 0;
  for (let i = 0; i < n; i++) {
    top = Math.max(top, a[i]);
    total += a[i] * w[i];
  }
  for (let h = 1; h <= top; h++) levelLosses(n, a, w, h, gains);
  gains.sort((x, y) => y - x);
  const loss = [total];
  for (const g of gains) loss.push(loss[loss.length - 1] - g);
  return trips.map((k) => loss[Math.min(k, gains.length)]);
}

const n = data[0], q = data[1];
const a = data.slice(2, 2 + n);
const w = data.slice(2 + n, 2 + 2 * n);
const trips = data.slice(2 + 2 * n, 2 + 2 * n + q);
console.log(leastLosses(n, a, w, trips).join("\n"));
