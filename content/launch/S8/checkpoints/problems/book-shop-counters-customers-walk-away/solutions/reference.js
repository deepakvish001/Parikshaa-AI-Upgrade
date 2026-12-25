const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// customers holds [arrive, need]. Return [billed, minute the last bill ends].
function billing(k, p, customers) {
  const heap = new Float64Array(k);
  let served = 0, last = 0;
  for (const [arrive, need] of customers) {
    const start = Math.max(arrive, heap[0]);
    if (start - arrive > p) continue;
    const value = start + need;
    served++;
    last = Math.max(last, value);
    let at = 0;
    while (2 * at + 1 < k) {
      let child = 2 * at + 1;
      if (child + 1 < k && heap[child + 1] < heap[child]) child++;
      if (heap[child] >= value) break;
      heap[at] = heap[child];
      at = child;
    }
    heap[at] = value;
  }
  return [served, last];
}

const [n, k, p] = data;
const customers = [];
for (let i = 0; i < n; i++) customers.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(billing(k, p, customers).join(" "));
