const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function makeHeap() {
  const a = [];
  return {
    get size() { return a.length; },
    push(d, v) {
      let i = a.length;
      a.push(null);
      while (i > 0 && a[(i - 1) >> 1][0] > d) {
        a[i] = a[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      a[i] = [d, v];
    },
    pop() {
      const top = a[0];
      const last = a.pop();
      let i = 0;
      while (2 * i + 1 < a.length) {
        let c = 2 * i + 1;
        if (c + 1 < a.length && a[c + 1][0] < a[c][0]) c++;
        if (a[c][0] >= last[0]) break;
        a[i] = a[c];
        i = c;
      }
      if (a.length > 0) a[i] = last;
      return top;
    },
  };
}

// price[1..n] are pump prices, roads are [u, v, len]. Return the least money, or -1.
function fullTankTrip(n, cap, price, roads) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of roads) {
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }
  const size = cap + 1;
  const money = new Array((n + 1) * size).fill(-1);
  const heap = makeHeap();
  money[size] = 0;
  heap.push(0, size);
  while (heap.size > 0) {
    const [d, state] = heap.pop();
    if (d > money[state]) continue;
    const u = Math.floor(state / size);
    const f = state % size;
    if (u === n) return d;
    if (f < cap) {
      const nd = d + price[u] * (cap - f);
      const into = u * size + cap;
      if (money[into] < 0 || nd < money[into]) {
        money[into] = nd;
        heap.push(nd, into);
      }
    }
    for (const [v, w] of graph[u]) {
      if (w > f) continue;
      const into = v * size + f - w;
      if (money[into] < 0 || d < money[into]) {
        money[into] = d;
        heap.push(d, into);
      }
    }
  }
  return -1;
}

const [n, m, cap] = data;
const price = [0, ...data.slice(3, 3 + n)];
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + n + 3 * i, 6 + n + 3 * i));
console.log(fullTankTrip(n, cap, price, roads));
