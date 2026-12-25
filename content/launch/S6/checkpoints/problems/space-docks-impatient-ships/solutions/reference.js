const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function before(x, y) {
  return x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]);
}

function push(h, v) {
  let i = h.length;
  h.push(v);
  while (i > 0 && before(v, h[(i - 1) >> 1])) {
    h[i] = h[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  h[i] = v;
}

function pop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let c = 2 * i + 1;
    if (c + 1 < h.length && before(h[c + 1], h[c])) c++;
    if (!before(h[c], last)) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = last;
  return top;
}

// ships is a list of [a, d]. Return [ships that leave, busiest dock].
function portReport(k, w, ships) {
  const free = [];
  const busy = [];
  for (let i = 1; i <= k; i++) free.push([0, i]);
  const served = new Int32Array(k + 1);
  let left = 0;
  for (const [a, d] of ships) {
    while (busy.length && busy[0][0] <= a) push(free, [0, pop(busy)[1]]);
    let dock;
    let end;
    if (free.length) {
      dock = pop(free)[1];
      end = a + d;
    } else {
      if (busy[0][0] - a > w) {
        left++;
        continue;
      }
      const top = pop(busy);
      dock = top[1];
      end = top[0] + d;
    }
    push(busy, [end, dock]);
    served[dock]++;
  }
  let best = 1;
  for (let i = 2; i <= k; i++) if (served[i] > served[best]) best = i;
  return [left, best];
}

const n = data[0];
const ships = [];
for (let i = 0; i < n; i++) ships.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(portReport(data[1], data[2], ships).join(" "));
