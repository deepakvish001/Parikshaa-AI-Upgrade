const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const heap = [];
function push(key, id) {
  let i = heap.length;
  heap.push(null);
  while (i > 0 && heap[(i - 1) >> 1][0] > key) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = [key, id];
}

function pop() {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length) {
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let child = 2 * i + 1;
      if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++;
      if (heap[child][0] >= last[0]) break;
      heap[i] = heap[child];
      i = child;
    }
    heap[i] = last;
  }
  return top;
}

// roads is a list of [u, v, w]. Return the guaranteed time from town 1 to town n, or -1.
function worstCaseTime(n, roads) {
  const near = Array.from({ length: n + 1 }, () => []);
  roads.forEach(([u, v, w], i) => {
    near[u].push([v, w, i]);
    near[v].push([u, w, i]);
  });
  const dist = new Array(n + 1).fill(Infinity);
  const detour = new Array(n + 1).fill(Infinity);
  const value = new Array(n + 1).fill(Infinity);
  const up = new Int32Array(n + 1);
  const used = new Int32Array(n + 1).fill(-1);
  const depth = new Int32Array(n + 1);
  const jump = Int32Array.from({ length: n + 1 }, (_, i) => i);
  dist[n] = 0;
  push(0, n);
  while (heap.length) {
    const [d, x] = pop();
    if (d > dist[x]) continue;
    if (x !== n) depth[x] = depth[up[x]] + 1;
    for (const [y, w, i] of near[x]) {
      if (d + w < dist[y]) {
        dist[y] = d + w;
        up[y] = x;
        used[y] = i;
        push(dist[y], y);
      }
    }
  }
  const inTree = new Uint8Array(roads.length);
  for (let x = 1; x <= n; x++) if (used[x] >= 0) inTree[used[x]] = 1;
  const outside = [];
  roads.forEach(([u, v, w], i) => {
    if (!inTree[i] && dist[u] < Infinity) outside.push([dist[u] + w + dist[v], u, v]);
  });
  outside.sort((p, q) => p[0] - q[0]);
  const find = (x) => {
    while (jump[x] !== x) {
      jump[x] = jump[jump[x]];
      x = jump[x];
    }
    return x;
  };
  for (const [total, u, v] of outside) {
    let a = find(u);
    let b = find(v);
    while (a !== b) {
      if (depth[a] < depth[b]) [a, b] = [b, a];
      detour[a] = total - dist[a];
      jump[a] = up[a];
      a = find(a);
    }
  }
  value[n] = 0;
  push(0, n);
  while (heap.length) {
    const [d, x] = pop();
    if (d > value[x]) continue;
    for (const [y, w] of near[x]) {
      const cost = Math.max(detour[y], d + w);
      if (cost < value[y]) {
        value[y] = cost;
        push(cost, y);
      }
    }
  }
  return value[1] < Infinity ? value[1] : -1;
}

const roads = [];
for (let i = 0; i < data[1]; i++) roads.push([data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]]);
console.log(String(worstCaseTime(data[0], roads)));
