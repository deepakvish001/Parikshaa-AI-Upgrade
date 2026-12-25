const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function minPayment(n, E, e, a, b, d, c) {
  const order = Array.from({ length: n }, (_, i) => i).sort((x, y) => d[x] - d[y]);
  const heap = [];
  function push(item) {
    let i = heap.length;
    heap.push(item);
    while (i > 0 && heap[(i - 1) >> 1][0] > item[0]) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = item;
  }
  function pop() {
    const item = heap.pop();
    if (!heap.length) return;
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let k = 2 * i + 1;
      if (k + 1 < heap.length && heap[k + 1][0] < heap[k][0]) k++;
      if (heap[k][0] >= item[0]) break;
      heap[i] = heap[k];
      i = k;
    }
    heap[i] = item;
  }
  let time = 0, cost = 0, early = 0;
  for (const i of order) {
    time += a[i];
    if (a[i] > b[i]) push([c[i], a[i] - b[i]]);
    while (time > d[i]) {
      if (early < E && (!heap.length || (early + 1) * e < heap[0][0])) {
        let count = Math.min(E - early, time - d[i]);
        if (heap.length) count = Math.min(count, Math.floor(heap[0][0] / e) - early);
        cost += (e * count * (2 * early + count + 1)) / 2;
        early += count;
        time -= count;
        continue;
      }
      if (!heap.length) return -1;
      const top = heap[0];
      const take = Math.min(top[1], time - d[i]);
      time -= take;
      cost += take * top[0];
      top[1] -= take;
      if (top[1] === 0) pop();
    }
  }
  return cost;
}

const [n, E, e] = data;
const a = [], b = [], d = [], c = [];
for (let i = 0; i < n; i++) {
  a.push(data[3 + 4 * i]);
  b.push(data[4 + 4 * i]);
  d.push(data[5 + 4 * i]);
  c.push(data[6 + 4 * i]);
}
console.log(String(minPayment(n, E, e, a, b, d, c)));
