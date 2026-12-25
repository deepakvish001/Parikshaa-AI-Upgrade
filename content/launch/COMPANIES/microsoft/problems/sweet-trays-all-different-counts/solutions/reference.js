const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// count[i] pieces worth price[i] each. Return the smallest total value that must be taken out.
function leastLoss(count, price) {
  const n = count.length;
  const order = count.map((c, i) => [price[i], c]).sort((a, b) => b[1] - a[1]);
  const heap = [];
  const push = (t) => {
    let i = heap.length;
    heap.push(t);
    while (i > 0 && heap[(i - 1) >> 1][0] < t[0]) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = t;
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      let i = 0;
      while (2 * i + 1 < heap.length) {
        let c = 2 * i + 1;
        if (c + 1 < heap.length && heap[c + 1][0] > heap[c][0]) c++;
        if (heap[c][0] <= last[0]) break;
        heap[i] = heap[c];
        i = c;
      }
      heap[i] = last;
    }
    return top;
  };
  let lost = 0;
  let at = 0;
  let level = order[0][1];
  while (level > 0 && (at < n || heap.length)) {
    if (!heap.length) level = Math.min(level, order[at][1]);
    while (at < n && order[at][1] >= level) push(order[at++]);
    const [cost, have] = pop();
    lost += cost * (have - level);
    level--;
  }
  for (const [cost, have] of heap) lost += cost * have;
  for (; at < n; at++) lost += order[at][0] * order[at][1];
  return lost;
}

const n = data[0];
console.log(String(leastLoss(data.slice(1, n + 1), data.slice(n + 1))));
