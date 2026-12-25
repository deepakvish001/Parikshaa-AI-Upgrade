const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events: [1, i, y] or [2, l, r, x, k]. Return [count, total] for every type 2.
function vanVisits(load, events) {
  const n = load.length;
  let size = 1;
  while (size < n) size *= 2;
  const top = new Array(2 * size).fill(-1);
  for (let i = 0; i < n; i++) top[size + i] = load[i];
  for (let v = size - 1; v > 0; v--) top[v] = Math.max(top[2 * v], top[2 * v + 1]);
  const put = (i, value) => {
    let v = size + i;
    top[v] = value;
    for (v >>= 1; v > 0; v >>= 1) top[v] = Math.max(top[2 * v], top[2 * v + 1]);
  };
  const firstAbove = (start, x) => {
    let v = size + start;
    while (top[v] <= x) {
      while (v % 2 === 1) v >>= 1;
      if (v === 0) return n;
      v++;
    }
    while (v < size) {
      v *= 2;
      if (top[v] <= x) v++;
    }
    return v - size;
  };
  const answers = [];
  for (const e of events) {
    if (e[0] === 1) {
      put(e[1] - 1, e[2]);
      continue;
    }
    const [, l, r, x, k] = e;
    let count = 0;
    let total = 0;
    for (let at = l - 1; count < k && at < r; at++) {
      at = firstAbove(at, x);
      if (at >= r) break;
      count++;
      total += top[size + at];
      put(at, 0);
    }
    answers.push([count, total]);
  }
  return answers;
}

const [n, q] = data;
const load = data.slice(2, 2 + n);
const events = [];
for (let t = 0, p = 2 + n; t < q; t++) {
  const step = data[p] === 1 ? 3 : 5;
  events.push(data.slice(p, p + step));
  p += step;
}
console.log(vanVisits(load, events).map((a) => a.join(" ")).join("\n"));
