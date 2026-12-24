const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const before = (a, b) => a[0] !== b[0] ? a[0] > b[0] : a[1] < b[1];
function takeTop(heap) {
  const top = heap[0], last = heap.pop();
  if (heap.length) {
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let c = 2 * i + 1;
      if (c + 1 < heap.length && before(heap[c + 1], heap[c])) c++;
      if (!before(heap[c], last)) break;
      heap[i] = heap[c];
      i = c;
    }
    heap[i] = last;
  }
  return top;
}
// Return the pipe fixed at every message with p = 0 (0 if nothing leaks).
function fixOrder(p, s) {
  const now = new Array(100001).fill(0), heap = [], fixed = [];
  for (let e = 0; e < p.length; e++) {
    if (p[e] > 0) {
      now[p[e]] = s[e];
      const item = [s[e], p[e]];
      let i = heap.length;
      heap.push(item);
      while (i > 0 && before(item, heap[(i - 1) >> 1])) {
        heap[i] = heap[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      heap[i] = item;
      continue;
    }
    while (heap.length && now[heap[0][1]] !== heap[0][0]) takeTop(heap);
    const pipe = heap.length ? takeTop(heap)[1] : 0;
    now[pipe] = 0;
    fixed.push(pipe);
  }
  return fixed;
}

const p = [], s = [];
for (let i = 0; i < data[0]; i++) {
  p.push(data[1 + 2 * i]);
  s.push(data[2 + 2 * i]);
}
console.log(fixOrder(p, s).join(" "));
