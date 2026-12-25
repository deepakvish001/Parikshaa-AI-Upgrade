const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a min-heap; push x, then take the smallest out
function pushPop(heap, x) {
  if (x <= heap[0]) return x;
  const out = heap[0];
  const size = heap.length;
  let i = 0;
  while (2 * i + 1 < size) {
    let child = 2 * i + 1;
    if (child + 1 < size && heap[child + 1] < heap[child]) child++;
    if (heap[child] >= x) break;
    heap[i] = heap[child];
    i = child;
  }
  heap[i] = x;
  return out;
}

// runs has 3n numbers. Return the smallest early sum minus late sum.
function minDifference(n, runs) {
  const left = new Array(3 * n).fill(0);
  const low = Float64Array.from(runs.slice(0, n), (x) => -x).sort();
  let total = 0;
  for (let i = 0; i < n; i++) total += runs[i];
  left[n - 1] = total;
  for (let i = n; i < 2 * n; i++) {
    total += runs[i] + pushPop(low, -runs[i]);
    left[i] = total;
  }
  const high = Float64Array.from(runs.slice(2 * n)).sort();
  let late = 0;
  for (let i = 2 * n; i < 3 * n; i++) late += runs[i];
  let best = left[2 * n - 1] - late;
  for (let i = 2 * n - 1; i >= n; i--) {
    late += runs[i] - pushPop(high, runs[i]);
    best = Math.min(best, left[i - 1] - late);
  }
  return best;
}

console.log(String(minDifference(data[0], data.slice(1))));
