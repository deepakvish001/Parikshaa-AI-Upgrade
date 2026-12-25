const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const heap = [];
function push(v) {
  let i = heap.length;
  heap.push(v);
  while (i > 0 && heap[(i - 1) >> 1] > v) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = v;
}
function pop() {
  const v = heap.pop();
  if (!heap.length) return;
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let c = 2 * i + 1;
    if (c + 1 < heap.length && heap[c + 1] < heap[c]) c++;
    if (heap[c] >= v) break;
    heap[i] = heap[c];
    i = c;
  }
  heap[i] = v;
}

// cap has n numbers, loads holds [l, r] with chambers from 1. Return the number placed.
function maxLoads(n, cap, loads) {
  const starts = Array.from({ length: n }, () => []);
  for (const [l, r] of loads) starts[l - 1].push((r - l + n) % n);
  let done = 0;
  for (let step = 0; step < 2 * n; step++) {
    const i = step % n;
    for (const length of starts[i]) push(step + length);
    while (heap.length && heap[0] < step) pop();
    let room = cap[i];
    while (room > 0 && heap.length) {
      pop();
      room--;
      if (step >= n) done++;
    }
  }
  return done;
}

const n = data[0];
const m = data[1];
const cap = data.slice(2, 2 + n);
const loads = [];
for (let j = 0; j < m; j++) loads.push([data[2 + n + 2 * j], data[3 + n + 2 * j]]);
console.log(maxLoads(n, cap, loads));
