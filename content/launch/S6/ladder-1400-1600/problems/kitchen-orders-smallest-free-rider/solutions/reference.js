const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(h, item) {
  let i = h.length;
  h.push(item);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (h[p][0] <= item[0]) break;
    h[i] = h[p];
    i = p;
  }
  h[i] = item;
}

function pop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let c = 2 * i + 1;
    if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++;
    if (h[c][0] >= last[0]) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = last;
  return top;
}
// Returns the rider of each order.
function assignRiders(k, t, d) {
  const idle = [];
  const busy = [];
  for (let r = 1; r <= k; r++) push(idle, [r, r]);
  let clock = 0;
  const riders = [];
  for (let i = 0; i < t.length; i++) {
    clock = Math.max(clock, t[i]);
    if (idle.length === 0 && busy[0][0] > clock) clock = busy[0][0];
    while (busy.length > 0 && busy[0][0] <= clock) {
      const id = pop(busy)[1];
      push(idle, [id, id]);
    }
    const rider = pop(idle)[1];
    push(busy, [clock + d[i], rider]);
    riders.push(rider);
  }
  return riders;
}

const k = data[0];
const n = data[1];
const t = [];
const d = [];
for (let i = 0; i < n; i++) {
  t.push(data[2 + 2 * i]);
  d.push(data[3 + 2 * i]);
}
console.log(assignRiders(k, t, d).join(" "));
