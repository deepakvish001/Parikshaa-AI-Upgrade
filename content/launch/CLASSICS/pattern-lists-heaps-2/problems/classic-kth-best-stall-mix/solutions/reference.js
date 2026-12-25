const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function add(heap, loss, last) {
  let i = heap.length;
  heap.push(null);
  while (i > 0 && heap[(i - 1) >> 1][0] > loss) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = [loss, last];
}

function take(heap) {
  const top = heap[0];
  const moved = heap.pop();
  if (heap.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let child = 2 * i + 1;
    if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++;
    if (heap[child][0] >= moved[0]) break;
    heap[i] = heap[child];
    i = child;
  }
  heap[i] = moved;
  return top;
}

// Return the k-th largest value over all mixes, the empty one included.
function kthLargestSum(profit, k) {
  let best = 0;
  for (const x of profit) if (x > 0) best += x;
  const cost = Float64Array.from(profit, Math.abs).sort();
  const n = cost.length;
  const waiting = [];
  add(waiting, cost[0], 0);
  let loss = 0;
  for (let step = 1; step < k; step++) {
    const [value, i] = take(waiting);
    loss = value;
    if (i + 1 < n) {
      add(waiting, loss + cost[i + 1], i + 1);
      add(waiting, loss + cost[i + 1] - cost[i], i + 1);
    }
  }
  return best - loss;
}

const [n, k] = data;
console.log(String(kthLargestSum(data.slice(2, 2 + n), k)));
