const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, value) {
  let at = heap.length;
  heap.push(value);
  while (at > 0) {
    const up = (at - 1) >> 1;
    if (heap[up] >= value) break;
    heap[at] = heap[up];
    at = up;
  }
  heap[at] = value;
}

function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top;
  let at = 0;
  while (2 * at + 1 < heap.length) {
    let child = 2 * at + 1;
    if (child + 1 < heap.length && heap[child + 1] > heap[child]) child++;
    if (heap[child] <= last) break;
    heap[at] = heap[child];
    at = child;
  }
  heap[at] = last;
  return top;
}

// d[i], c[i]: minutes and cut-off of lot i+1. Return the smallest sum of finishing minutes, or -1.
function leastBoard(d, c) {
  const lots = c.map((cut, i) => [cut, d[i]]).sort((a, b) => b[0] - a[0]);
  const n = lots.length;
  let clock = d.reduce((a, b) => a + b, 0);
  const ready = [];
  let at = 0;
  let answer = 0;
  for (let place = 0; place < n; place++) {
    while (at < n && lots[at][0] >= clock) push(ready, lots[at++][1]);
    if (ready.length === 0) return -1;
    const longest = pop(ready);
    answer += clock;
    clock -= longest;
  }
  return answer;
}

const n = data[0];
console.log(leastBoard(data.slice(1, n + 1), data.slice(n + 1)));
