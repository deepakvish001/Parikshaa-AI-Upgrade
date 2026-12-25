const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[i] and r[i] are the hostel and roll number of the i-th student. Return the smallest line.
function bestLine(n, h, r) {
  const nxt = new Int32Array(n).fill(-1);
  const last = new Int32Array(n + 1).fill(-1);
  const heap = [];
  const push = (i) => {
    let at = heap.length;
    heap.push(i);
    while (at > 0 && r[heap[(at - 1) >> 1]] > r[i]) {
      heap[at] = heap[(at - 1) >> 1];
      at = (at - 1) >> 1;
    }
    heap[at] = i;
  };
  const pop = () => {
    const top = heap[0];
    const end = heap.pop();
    if (heap.length > 0) {
      let at = 0;
      while (2 * at + 1 < heap.length) {
        let child = 2 * at + 1;
        if (child + 1 < heap.length && r[heap[child + 1]] < r[heap[child]]) child++;
        if (r[heap[child]] >= r[end]) break;
        heap[at] = heap[child];
        at = child;
      }
      heap[at] = end;
    }
    return top;
  };
  for (let i = 0; i < n; i++) {
    if (last[h[i]] >= 0) nxt[last[h[i]]] = i;
    else push(i);
    last[h[i]] = i;
  }
  const line = [];
  while (heap.length > 0) {
    const i = pop();
    line.push(r[i]);
    if (nxt[i] >= 0) push(nxt[i]);
  }
  return line;
}

const n = data[0];
console.log(bestLine(n, data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1)).join(" "));
