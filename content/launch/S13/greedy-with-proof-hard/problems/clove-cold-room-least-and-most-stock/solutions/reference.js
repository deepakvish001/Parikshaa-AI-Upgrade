const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A heap of [key, entry] with the smallest key on top.
function push(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0) {
    const up = (i - 1) >> 1;
    if (heap[up][0] <= item[0]) break;
    heap[i] = heap[up];
    i = up;
  }
  heap[i] = item;
}

function pop(heap) {
  const item = heap.pop();
  if (heap.length === 0) return;
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let child = 2 * i + 1;
    if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++;
    if (heap[child][0] >= item[0]) break;
    heap[i] = heap[child];
    i = child;
  }
  heap[i] = item;
}

// days holds [a, p, b, s, lo, hi, h]. Return the largest profit, or null if it is impossible.
function bestProfit(days) {
  let low = 0; // the stock can be low..high
  let high = 0;
  let profit = 0; // the best profit when the stock is low
  let fee = 0; // every step in the heaps still has to be lowered by this
  const left = []; // how many equal steps an entry has
  const large = []; // the steps with the sign turned
  const small = [];
  const add = (step, many) => {
    push(large, [-step - fee, left.length]);
    push(small, [step + fee, left.length]);
    left.push(many);
  };
  for (const [a, p, b, s, lo, hi, h] of days) {
    add(-s, b);
    low -= b;
    profit += b * s;
    add(-p, a);
    high += a;
    if (high < lo || low > hi) return null;
    while (low < lo) {
      const [key, i] = large[0];
      const many = Math.min(left[i], lo - low);
      left[i] -= many;
      low += many;
      profit -= many * (key + fee);
      if (left[i] === 0) pop(large);
    }
    while (high > hi) {
      const i = small[0][1];
      const many = Math.min(left[i], high - hi);
      left[i] -= many;
      high -= many;
      if (left[i] === 0) pop(small);
    }
    fee += h;
    profit -= low * h;
  }
  return profit;
}

const days = [];
for (let i = 0; i < data[0]; i++) days.push(data.slice(1 + 7 * i, 8 + 7 * i));
const answer = bestProfit(days);
console.log(answer === null ? "IMPOSSIBLE" : String(answer));
