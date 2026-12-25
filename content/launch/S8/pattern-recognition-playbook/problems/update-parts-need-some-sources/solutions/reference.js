const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0 && heap[(i - 1) >> 1][0] > item[0]) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = item;
}

function pop(heap) {
  const top = heap[0], last = heap.pop();
  if (heap.length === 0) return top;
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

function finishTime(t, k, sources) {
  const n = t.length;
  const waiting = Array.from({ length: n }, () => []);
  sources.forEach((src, i) => src.forEach((s) => waiting[s - 1].push(i)));
  const need = k.slice();
  const heap = [];
  for (let i = 0; i < n; i++) if (need[i] === 0) push(heap, [t[i], i]);
  let finished = 0, last = 0;
  while (heap.length > 0) {
    const [time, part] = pop(heap);
    finished++; last = time;
    for (const other of waiting[part])
      if (--need[other] === 0) push(heap, [time + t[other], other]);
  }
  return finished === n ? last : -1;
}

const n = data[0], t = [], k = [], sources = [];
let at = 1;
for (let i = 0; i < n; i++) {
  t.push(data[at]);
  k.push(data[at + 1]);
  const m = data[at + 2];
  sources.push(data.slice(at + 3, at + 3 + m));
  at += 3 + m;
}
console.log(String(finishTime(t, k, sources)));
