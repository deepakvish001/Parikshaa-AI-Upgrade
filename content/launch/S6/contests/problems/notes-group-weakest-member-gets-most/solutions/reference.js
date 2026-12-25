const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function heapPush(heap, entry) {
  let i = heap.length;
  heap.push(entry);
  while (i > 0 && heap[(i - 1) >> 1][0] > entry[0]) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = entry;
}
function heapPop(heap) {
  const top = heap[0];
  const last = heap.pop();
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let c = 2 * i + 1;
    if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
    if (heap[c][0] >= last[0]) break;
    heap[i] = heap[c];
    i = c;
  }
  if (heap.length > 0) heap[i] = last;
  return top;
}
// pair i joins students a[i] and b[i] with w[i] pages (i = 0..m-1). Return [strength, students].
function bestGroup(n, m, a, b, w) {
  const near = Array.from({ length: n + 1 }, () => []);
  const support = new Array(n + 1).fill(0);
  for (let i = 0; i < m; i++) {
    near[a[i]].push([b[i], w[i]]);
    near[b[i]].push([a[i], w[i]]);
    support[a[i]] += w[i];
    support[b[i]] += w[i];
  }
  const heap = [];
  for (let i = 1; i <= n; i++) heapPush(heap, [support[i], i]);
  const gone = new Uint8Array(n + 1);
  let best = -1;
  let size = 0;
  let left = n;
  while (left > 0) {
    const [low, u] = heapPop(heap);
    if (gone[u] || low !== support[u]) continue;
    if (low > best) {
      best = low;
      size = left;
    }
    gone[u] = 1;
    left--;
    for (const [v, pages] of near[u]) {
      if (gone[v]) continue;
      support[v] -= pages;
      heapPush(heap, [support[v], v]);
    }
  }
  return [best, size];
}

const n = data[0];
const m = data[1];
const a = [];
const b = [];
const w = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + 3 * i]);
  b.push(data[3 + 3 * i]);
  w.push(data[4 + 3 * i]);
}
console.log(bestGroup(n, m, a, b, w).join(" "));
