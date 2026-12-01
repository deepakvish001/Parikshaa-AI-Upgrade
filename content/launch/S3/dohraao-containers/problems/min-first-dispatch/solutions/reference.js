// JavaScript has no priority queue, so this is a hand-written binary min-heap of [t, id].
// less() compares t first, then id. Values stay far below 2^53, so plain numbers are exact.
// cancel only clears waiting; send pops stale entries off the top first (lazy deletion).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const heap = [];
const waiting = new Set();
const less = (a, b) => (a[0] !== b[0] ? a[0] < b[0] : a[1] < b[1]);
function push(e) {
  heap.push(e);
  let i = heap.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (!less(heap[i], heap[p])) break;
    [heap[i], heap[p]] = [heap[p], heap[i]];
    i = p;
  }
}
function pop() {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length > 0) {
    heap[0] = last;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1;
      const r = l + 1;
      let m = i;
      if (l < heap.length && less(heap[l], heap[m])) m = l;
      if (r < heap.length && less(heap[r], heap[m])) m = r;
      if (m === i) break;
      [heap[i], heap[m]] = [heap[m], heap[i]];
      i = m;
    }
  }
  return top;
}
const out = [];
let pos = 1;
for (let k = 0; k < q; k++) {
  const op = data[pos];
  if (op === "add") {
    const id = Number(data[pos + 1]);
    push([Number(data[pos + 2]), id]);
    waiting.add(id);
    pos += 3;
  } else if (op === "cancel") {
    waiting.delete(Number(data[pos + 1]));
    pos += 2;
  } else {
    pos += 1;
    while (heap.length > 0 && !waiting.has(heap[0][1])) pop();
    if (heap.length > 0) {
      const id = pop()[1];
      waiting.delete(id);
      out.push(String(id));
    } else {
      out.push("IDLE");
    }
  }
}
process.stdout.write(out.join("\n") + "\n");
