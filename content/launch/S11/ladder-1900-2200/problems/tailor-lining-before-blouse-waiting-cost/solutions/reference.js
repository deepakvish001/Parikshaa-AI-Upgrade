const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function minWaiting(n, t, w, p) {
  const T = [0, ...t], W = [0, ...w];
  const head = Array.from({ length: n + 1 }, (_, i) => i);
  const find = (x) => {
    while (head[x] !== x) {
      head[x] = head[head[x]];
      x = head[x];
    }
    return x;
  };
  const heap = [];
  function push(e) {
    let i = heap.length;
    heap.push(e);
    while (i > 0 && heap[(i - 1) >> 1][0] < e[0]) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = e;
  }
  function pop() {
    const top = heap[0], e = heap.pop();
    if (!heap.length) return top;
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let k = 2 * i + 1;
      if (k + 1 < heap.length && heap[k + 1][0] > heap[k][0]) k++;
      if (heap[k][0] <= e[0]) break;
      heap[i] = heap[k];
      i = k;
    }
    heap[i] = e;
    return top;
  }
  let loss = 0;
  for (let i = 1; i <= n; i++) {
    loss += T[i] * W[i];
    push([W[i] / T[i], i, T[i]]);
  }
  while (heap.length) {
    const [, v, size] = pop();
    if (find(v) !== v || T[v] !== size) continue;
    const u = find(p[v - 1]);
    loss += T[u] * W[v];
    head[v] = u;
    T[u] += T[v];
    W[u] += W[v];
    if (u) push([W[u] / T[u], u, T[u]]);
  }
  return loss;
}

const n = data[0];
const t = [], w = [], p = [];
for (let i = 0; i < n; i++) {
  t.push(data[1 + 3 * i]);
  w.push(data[2 + 3 * i]);
  p.push(data[3 + 3 * i]);
}
console.log(String(minWaiting(n, t, w, p)));
