const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestRush(n, t, d, r, c) {
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => d[a] - d[b]);
  const heap = [];
  const swap = (a, b) => {
    const x = heap[a];
    heap[a] = heap[b];
    heap[b] = x;
  };
  let now = 0;
  let money = 0;
  for (const i of order) {
    now += t[i];
    heap.push([c[i], r[i]]);
    for (let at = heap.length - 1; at > 0 && heap[(at - 1) >> 1][0] > heap[at][0]; at = (at - 1) >> 1) swap(at, (at - 1) >> 1);
    while (now > d[i]) {
      if (heap.length === 0) return -1;
      const top = heap[0];
      const cut = Math.min(top[1], now - d[i]);
      now -= cut;
      money += cut * top[0];
      top[1] -= cut;
      if (top[1] === 0) {
        const last = heap.pop();
        if (heap.length) {
          heap[0] = last;
          let v = 0;
          while (2 * v + 1 < heap.length) {
            let w = 2 * v + 1;
            if (w + 1 < heap.length && heap[w + 1][0] < heap[w][0]) w++;
            if (heap[w][0] >= heap[v][0]) break;
            swap(v, w);
            v = w;
          }
        }
      }
    }
  }
  return money;
}

const n = data[0];
const t = [];
const d = [];
const r = [];
const c = [];
for (let i = 0; i < n; i++) {
  t.push(data[1 + 4 * i]);
  d.push(data[2 + 4 * i]);
  r.push(data[3 + 4 * i]);
  c.push(data[4 + 4 * i]);
}
console.log(String(cheapestRush(n, t, d, r, c)));
