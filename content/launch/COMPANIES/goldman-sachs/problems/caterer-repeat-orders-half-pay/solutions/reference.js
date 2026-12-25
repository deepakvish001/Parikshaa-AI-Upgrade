const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(h, v) {
  let i = h.length;
  h.push(v);
  while (i > 0 && h[(i - 1) >> 1] < v) {
    h[i] = h[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  h[i] = v;
}

function pop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length) {
    let i = 0;
    while (2 * i + 1 < h.length) {
      let c = 2 * i + 1;
      if (c + 1 < h.length && h[c + 1] > h[c]) c++;
      if (h[c] <= last) break;
      h[i] = h[c];
      i = c;
    }
    h[i] = last;
  }
  return top;
}

// Return the smallest number of orders, or -1.
function fewestOrders(money, target, need, pay) {
  const order = need.map((v, i) => i).sort((a, b) => need[a] - need[b]);
  const heap = [];
  let nxt = 0;
  let done = 0;
  while (money < target) {
    while (nxt < order.length && need[order[nxt]] <= money) push(heap, pay[order[nxt++]]);
    if (!heap.length) return -1;
    const best = pop(heap);
    money += best;
    done++;
    if (best > 1) push(heap, Math.floor(best / 2));
  }
  return done;
}

const [n, money, target] = data;
const need = [];
const pay = [];
for (let i = 0; i < n; i++) {
  need.push(data[3 + 2 * i]);
  pay.push(data[4 + 2 * i]);
}
console.log(fewestOrders(money, target, need, pay));
