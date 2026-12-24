const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, value) {
  let at = heap.length;
  heap.push(value);
  while (at > 0 && heap[(at - 1) >> 1] > value) {
    heap[at] = heap[(at - 1) >> 1];
    at = (at - 1) >> 1;
  }
  heap[at] = value;
}

function pop(heap) {
  const top = heap[0], value = heap.pop();
  let at = 0;
  while (2 * at + 1 < heap.length) {
    let child = 2 * at + 1;
    if (child + 1 < heap.length && heap[child + 1] < heap[child]) child++;
    if (heap[child] >= value) break;
    heap[at] = heap[child];
    at = child;
  }
  if (heap.length) heap[at] = value;
  return top;
}

// orders holds [s, e]. Return how many of them can be made with m lenses a day.
function mostOrders(orders, m) {
  orders.sort((x, y) => x[0] - y[0]);
  const waiting = [];
  let made = 0, day = 0, i = 0;
  while (i < orders.length || waiting.length) {
    if (!waiting.length) day = orders[i][0];
    while (i < orders.length && orders[i][0] <= day) push(waiting, orders[i++][1]);
    let slots = m;
    while (waiting.length && slots > 0) {
      if (pop(waiting) >= day) {
        made++;
        slots--;
      }
    }
    day++;
  }
  return made;
}

const orders = [];
for (let i = 0; i < data[0]; i++) orders.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(mostOrders(orders, data[1]));
