const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// prices: r sorted rows of equal length. Return the k-th smallest total, one value from every row.
function kthHamper(prices, k) {
  let totals = [0];
  for (const row of prices) {
    // [value, kept total, place in the row]; totals are sorted, so this is already a heap
    const heap = totals.map((t, i) => [t + row[0], i, 0]);
    const sink = () => {
      const moving = heap[0];
      let at = 0;
      while (2 * at + 1 < heap.length) {
        let child = 2 * at + 1;
        if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++;
        if (heap[child][0] >= moving[0]) break;
        heap[at] = heap[child];
        at = child;
      }
      heap[at] = moving;
    };
    const merged = [];
    while (heap.length && merged.length < k) {
      const [value, i, j] = heap[0];
      merged.push(value);
      if (j + 1 < row.length) heap[0] = [totals[i] + row[j + 1], i, j + 1];
      else {
        const last = heap.pop();
        if (heap.length) heap[0] = last;
      }
      if (heap.length) sink();
    }
    totals = merged;
  }
  return totals[k - 1];
}

const [r, c, k] = data;
const prices = [];
for (let i = 0; i < r; i++) prices.push(data.slice(3 + i * c, 3 + (i + 1) * c));
console.log(kthHamper(prices, k));
