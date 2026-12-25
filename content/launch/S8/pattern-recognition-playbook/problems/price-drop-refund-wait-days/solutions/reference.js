const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the wait of every day, 0 if no refund ever comes.
function refundWait(price, c) {
  const wait = new Array(price.length).fill(0);
  const heap = []; // days, highest price on top
  for (let day = 0; day < price.length; day++) {
    while (heap.length && price[heap[0]] >= price[day] + c) {
      wait[heap[0]] = day - heap[0];
      const last = heap.pop();
      if (!heap.length) break;
      let at = 0;
      while (2 * at + 1 < heap.length) {
        let child = 2 * at + 1;
        if (child + 1 < heap.length && price[heap[child + 1]] > price[heap[child]]) child++;
        if (price[heap[child]] <= price[last]) break;
        heap[at] = heap[child];
        at = child;
      }
      heap[at] = last;
    }
    let at = heap.length;
    heap.push(day);
    while (at > 0 && price[heap[(at - 1) >> 1]] < price[day]) {
      heap[at] = heap[(at - 1) >> 1];
      at = (at - 1) >> 1;
    }
    heap[at] = day;
  }
  return wait;
}

const [n, c, ...price] = data;
console.log(refundWait(price, c).join(" "));
