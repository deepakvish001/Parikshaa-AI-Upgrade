const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestTotals(scores, k) {
  const heap = [];
  let total = 0;
  const out = [];
  for (const score of scores) {
    if (heap.length < k) {
      let i = heap.length;
      while (i > 0 && heap[(i - 1) >> 1] > score) {
        heap[i] = heap[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      heap[i] = score;
      total += score;
    } else if (score > heap[0]) {
      total += score - heap[0];
      let i = 0;
      while (2 * i + 1 < k) {
        let child = 2 * i + 1;
        if (child + 1 < k && heap[child + 1] < heap[child]) child++;
        if (heap[child] >= score) break;
        heap[i] = heap[child];
        i = child;
      }
      heap[i] = score;
    }
    out.push(total);
  }
  return out;
}

console.log(bestTotals(data.slice(2), data[1]).join(" "));
