const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// orders holds [d, v]. Return the largest total pay.
function bestProfit(n, p, orders) {
  orders.sort((a, b) => a[0] - b[0]);
  const heap = [];
  let total = 0;
  for (const [d, v] of orders) {
    let at = heap.length;
    heap.push(v);
    while (at > 0 && heap[(at - 1) >> 1] > v) {
      heap[at] = heap[(at - 1) >> 1];
      at = (at - 1) >> 1;
    }
    heap[at] = v;
    total += v;
    if (heap.length > d - Math.floor(d / p)) {
      total -= heap[0];
      const last = heap.pop();
      let k = 0;
      while (2 * k + 1 < heap.length) {
        let c = 2 * k + 1;
        if (c + 1 < heap.length && heap[c + 1] < heap[c]) c++;
        if (heap[c] >= last) break;
        heap[k] = heap[c];
        k = c;
      }
      if (heap.length) heap[k] = last;
    }
  }
  return total;
}

const [n, p] = data;
const orders = [];
for (let i = 0; i < n; i++) orders.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(String(bestProfit(n, p, orders)));
