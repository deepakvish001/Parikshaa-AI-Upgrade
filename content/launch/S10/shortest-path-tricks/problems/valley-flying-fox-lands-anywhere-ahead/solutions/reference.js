const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (heap[p][0] <= item[0]) break;
    heap[i] = heap[p];
    i = p;
  }
  heap[i] = item;
}

function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length > 0) {
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let c = 2 * i + 1;
      if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
      if (heap[c][0] >= last[0]) break;
      heap[i] = heap[c];
      i = c;
    }
    heap[i] = last;
  }
  return top;
}

// walk, cost, low, high are 1-indexed. Return the times of stations 1..n.
function arrivalTimes(n, walk, cost, low, high) {
  const arrive = new Array(n + 1).fill(-1);
  const skip = Array.from({ length: n + 2 }, (_, i) => i);
  const find = (x) => {
    while (skip[x] !== x) {
      skip[x] = skip[skip[x]];
      x = skip[x];
    }
    return x;
  };
  const heap = [[0, 0, 1]];
  while (heap.length > 0) {
    const [t, slide, x] = pop(heap);
    if (!slide && arrive[x] >= 0) continue;
    let j = slide ? find(low[x]) : x;
    const last = slide ? high[x] : x;
    while (j <= last) {
      arrive[j] = t;
      skip[j] = j + 1;
      if (j < n && walk[j] >= 0 && arrive[j + 1] < 0) push(heap, [t + walk[j], 0, j + 1]);
      if (j > 1 && walk[j - 1] >= 0 && arrive[j - 1] < 0) push(heap, [t + walk[j - 1], 0, j - 1]);
      push(heap, [t + cost[j], 1, j]);
      j = find(j + 1);
    }
  }
  return arrive.slice(1);
}

const n = data[0];
const column = (k) => [0, ...Array.from({ length: n }, (_, i) => data[1 + 4 * i + k])];
console.log(arrivalTimes(n, column(0), column(1), column(2), column(3)).join(" "));
