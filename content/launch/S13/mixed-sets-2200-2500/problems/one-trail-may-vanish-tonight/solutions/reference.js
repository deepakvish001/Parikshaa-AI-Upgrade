const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a heap of numbers: time * 65536 + camp
class Heap {
  constructor() {
    this.a = [];
  }

  push(x) {
    const a = this.a;
    let i = a.length;
    a.push(x);
    while (i > 0 && a[(i - 1) >> 1] > x) {
      a[i] = a[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    a[i] = x;
  }

  pop() {
    const a = this.a, best = a[0], x = a.pop();
    if (a.length) {
      let i = 0;
      for (;;) {
        let c = 2 * i + 1;
        if (c >= a.length) break;
        if (c + 1 < a.length && a[c + 1] < a[c]) c++;
        if (a[c] >= x) break;
        a[i] = a[c];
        i = c;
      }
      a[i] = x;
    }
    return best;
  }
}

// trails[i] = [u, v, w]. Return the safe time from camp 1 to camp n, or -1.
function safeTime(n, m, trails) {
  const beside = Array.from({ length: n + 1 }, () => []);
  trails.forEach(([u, v, w], i) => {
    beside[u].push([v, w, i]);
    beside[v].push([u, w, i]);
  });
  const dist = new Array(n + 1).fill(Infinity), parent = new Int32Array(n + 1), tree = new Int32Array(n + 1).fill(-1);
  const heap = new Heap();
  dist[n] = 0;
  heap.push(n);
  while (heap.a.length) {
    const now = heap.pop(), v = now % 65536, d = (now - v) / 65536;
    if (d > dist[v]) continue;
    for (const [u, w, i] of beside[v]) {
      if (d + w < dist[u]) {
        dist[u] = d + w;
        parent[u] = v;
        tree[u] = i;
        heap.push(dist[u] * 65536 + u);
      }
    }
  }
  const others = [];
  trails.forEach(([u, v, w], i) => {
    if (dist[u] < Infinity && tree[u] !== i && tree[v] !== i) others.push([dist[u] + dist[v] + w, u, v]);
  });
  others.sort((a, b) => a[0] - b[0]);
  const top = Int32Array.from({ length: n + 1 }, (_, v) => v); // leads to the nearest camp above that has no detour yet
  const climb = (x) => {
    while (top[x] !== x) {
      top[x] = top[top[x]];
      x = top[x];
    }
    return x;
  };
  const detour = new Array(n + 1).fill(Infinity);
  detour[n] = 0;
  for (const [ring, a, b] of others) {
    let u = climb(a), v = climb(b);
    while (u !== v) {
      if (dist[u] < dist[v]) [u, v] = [v, u];
      detour[u] = ring - dist[u];
      top[u] = parent[u];
      u = climb(u);
    }
  }
  const safe = new Array(n + 1).fill(Infinity), done = new Uint8Array(n + 1);
  safe[n] = 0;
  heap.push(n);
  while (heap.a.length) {
    const now = heap.pop(), v = now % 65536, d = (now - v) / 65536;
    if (done[v]) continue;
    done[v] = 1;
    if (v === 1) return d;
    for (const [u, w] of beside[v]) {
      const worst = Math.max(d + w, detour[u]);
      if (worst < safe[u]) {
        safe[u] = worst;
        heap.push(worst * 65536 + u);
      }
    }
  }
  return -1;
}

const n = data[0], m = data[1], trails = [];
for (let i = 0; i < m; i++) trails.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(safeTime(n, m, trails));
