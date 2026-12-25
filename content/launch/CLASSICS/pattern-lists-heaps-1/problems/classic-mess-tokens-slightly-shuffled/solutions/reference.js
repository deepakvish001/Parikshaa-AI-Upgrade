const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Every token is at most k places from its sorted place. Return the sorted array.
function sortNearly(n, k, tokens) {
  const heap = [];
  const res = [];
  function push(x) {
    let c = heap.length;
    heap.push(x);
    while (c > 0 && heap[(c - 1) >> 1] > x) {
      heap[c] = heap[(c - 1) >> 1];
      c = (c - 1) >> 1;
    }
    heap[c] = x;
  }
  function pop() {
    const top = heap[0];
    const last = heap.pop();
    let p = 0;
    while (2 * p + 1 < heap.length) {
      let c = 2 * p + 1;
      if (c + 1 < heap.length && heap[c + 1] < heap[c]) c++;
      if (heap[c] >= last) break;
      heap[p] = heap[c];
      p = c;
    }
    if (heap.length) heap[p] = last;
    return top;
  }
  for (const x of tokens) {
    push(x);
    if (heap.length > k) res.push(pop());
  }
  while (heap.length) res.push(pop());
  return res;
}

const n = data[0];
const k = data[1];
console.log(sortNearly(n, k, data.slice(2, n + 2)).join(" "));
