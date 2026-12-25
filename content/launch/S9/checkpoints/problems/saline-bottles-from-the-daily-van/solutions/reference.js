const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// need[i], stock[i], price[i] describe day i. Return the smallest cost, or -1.
function cheapestSupply(n, need, stock, price) {
  const heap = [];
  const push = (o) => {
    let i = heap.length;
    heap.push(o);
    while (i > 0 && heap[(i - 1) >> 1][0] > o[0]) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = o;
  };
  const pop = () => {
    const last = heap.pop();
    if (heap.length === 0) return;
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let child = 2 * i + 1;
      if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++;
      if (heap[child][0] >= last[0]) break;
      heap[i] = heap[child];
      i = child;
    }
    heap[i] = last;
  };
  let total = 0;
  for (let i = 0; i < n; i++) {
    push([price[i], stock[i]]);
    let want = need[i];
    while (want > 0 && heap.length > 0) {
      const take = Math.min(want, heap[0][1]);
      total += take * heap[0][0];
      want -= take;
      heap[0][1] -= take;
      if (heap[0][1] === 0) pop();
    }
    if (want > 0) return -1;
  }
  return total;
}

const n = data[0];
const need = [], stock = [], price = [];
for (let i = 0; i < n; i++) {
  need.push(data[1 + 3 * i]);
  stock.push(data[2 + 3 * i]);
  price.push(data[3 + 3 * i]);
}
console.log(String(cheapestSupply(n, need, stock, price)));
