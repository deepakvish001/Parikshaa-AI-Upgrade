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
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let child = 2 * i + 1;
    if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++;
    if (heap[child][0] >= last[0]) break;
    heap[i] = heap[child];
    i = child;
  }
  heap[i] = last;
  return top;
}

// Lane i joins u[i] and v[i], takes w[i] minutes and belongs to club c[i]. Return the minutes or -1.
function quickestWalk(n, u, v, w, c) {
  const lanes = [];
  for (let i = 0; i <= n; i++) lanes.push([]);
  for (let i = 0; i < u.length; i++) {
    lanes[u[i]].push([v[i], w[i], c[i]]);
    lanes[v[i]].push([u[i], w[i], c[i]]);
  }
  const arrivals = new Int32Array(n + 1);
  const cameBy = new Int32Array(n + 1);
  const queue = [[0, 1, 0]];
  while (queue.length > 0) {
    const [time, at, club] = pop(queue);
    if (arrivals[at] === 2 || (arrivals[at] === 1 && cameBy[at] === club)) continue;
    arrivals[at]++;
    cameBy[at] = club;
    if (at === n) return time;
    for (const [to, minutes, other] of lanes[at])
      if (other !== club && arrivals[to] < 2) push(queue, [time + minutes, to, other]);
  }
  return -1;
}

const n = data[0];
const m = data[1];
const u = [];
const v = [];
const w = [];
const c = [];
for (let i = 0; i < m; i++) {
  u.push(data[2 + 4 * i]);
  v.push(data[3 + 4 * i]);
  w.push(data[4 + 4 * i]);
  c.push(data[5 + 4 * i]);
}
console.log(quickestWalk(n, u, v, w, c));
