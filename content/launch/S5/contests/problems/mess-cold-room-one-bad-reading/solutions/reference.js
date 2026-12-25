const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

let left = 0;

function pushItem(heap, e) {
  let i = heap.length;
  heap.push(e);
  while (i > 0 && heap[(i - 1) >> 1][0] < e[0]) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = e;
}

function popItem(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let c = 2 * i + 1;
    if (c + 1 < heap.length && heap[c + 1][0] > heap[c][0]) c++;
    if (heap[c][0] <= last[0]) break;
    heap[i] = heap[c];
    i = c;
  }
  heap[i] = last;
  return top;
}

function two(heap) {
  while (heap[0][1] < left) popItem(heap);
  const first = popItem(heap);
  while (heap[0][1] < left) popItem(heap);
  const second = heap[0][0];
  pushItem(heap, first);
  return [first[0], second];
}

// return the number of runs that are safe after striking at most one reading
function safeRuns(n, D, temp) {
  const high = [];
  const low = [];
  let count = 0;
  for (let right = 0; right < n; right++) {
    pushItem(high, [temp[right], right]);
    pushItem(low, [-temp[right], right]);
    while (right - left + 1 > 2) {
      const [a, b] = two(high);
      const [c, d] = two(low);
      if (b + c <= D || a + d <= D) break;
      left++;
    }
    count += right - left + 1;
  }
  return count;
}

const n = data[0];
const D = data[1];
console.log(String(safeRuns(n, D, data.slice(2))));
