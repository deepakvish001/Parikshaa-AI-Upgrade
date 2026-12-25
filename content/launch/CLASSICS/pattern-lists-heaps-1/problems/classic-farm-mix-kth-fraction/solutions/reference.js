const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// sizes: 1 and then primes, increasing. Return [oil, water] of the k-th smallest sizes[i] / sizes[j], i < j.
function kthFraction(sizes, k) {
  const last = sizes.length - 1;
  const heap = [];
  for (let i = 0; i < last; i++) heap.push([sizes[i] / sizes[last], i, last]);
  let size = last;
  const sink = (at) => {
    const moving = heap[at];
    while (2 * at + 1 < size) {
      let child = 2 * at + 1;
      if (child + 1 < size && heap[child + 1][0] < heap[child][0]) child++;
      if (heap[child][0] >= moving[0]) break;
      heap[at] = heap[child];
      at = child;
    }
    heap[at] = moving;
  };
  for (let at = (size >> 1) - 1; at >= 0; at--) sink(at);
  for (let step = 1; step < k; step++) {
    const [, i, j] = heap[0];
    if (j - 1 > i) heap[0] = [sizes[i] / sizes[j - 1], i, j - 1];
    else heap[0] = heap[--size];
    sink(0);
  }
  return [sizes[heap[0][1]], sizes[heap[0][2]]];
}

console.log(kthFraction(data.slice(2), data[1]).join(" "));
