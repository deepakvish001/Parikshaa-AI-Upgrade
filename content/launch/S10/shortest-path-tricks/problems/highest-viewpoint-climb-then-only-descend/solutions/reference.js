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

function climb(start, height, near) {
  const dist = new Array(near.length).fill(Infinity);
  dist[start] = 0;
  const heap = [[0, start]];
  while (heap.length > 0) {
    const [d, x] = pop(heap);
    if (d > dist[x]) continue;
    for (const [y, w] of near[x]) {
      if (height[y] >= height[x] && d + w < dist[y]) {
        dist[y] = d + w;
        push(heap, [dist[y], y]);
      }
    }
  }
  return dist;
}

// height[1..n], paths[i] is [u, v, len]. Return [summit height, length] or [-1, -1].
function bestView(n, height, paths, limit) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of paths) {
    near[u].push([v, w]);
    near[v].push([u, w]);
  }
  const first = climb(1, height, near);
  const second = climb(n, height, near);
  let high = -1;
  let length = -1;
  for (let x = 1; x <= n; x++) {
    const total = first[x] + second[x];
    if (total <= limit && (height[x] > high || (height[x] === high && total < length))) {
      high = height[x];
      length = total;
    }
  }
  return [high, length];
}

const [n, m, limit] = data;
const height = [0, ...data.slice(3, 3 + n)];
const paths = [];
for (let i = 0; i < m; i++) paths.push(data.slice(3 + n + 3 * i, 6 + n + 3 * i));
const [high, length] = bestView(n, height, paths, limit);
console.log(high < 0 ? "-1" : `${high} ${length}`);
