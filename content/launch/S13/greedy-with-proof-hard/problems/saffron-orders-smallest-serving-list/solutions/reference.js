const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p and d are 0-based. Return the list of order numbers (from 1), or [] if there is none.
function servingList(n, p, d) {
  const FAR = 2 ** 40; // slack of an order that is packed already
  const NONE = n + 1;
  const queue = p.map((_, i) => i).sort((a, b) => d[a] - d[b] || a - b);
  let size = 1;
  while (size < n + 1) size *= 2;
  // The slack of place x is the sum of step[0..x] minus the time of now.
  const step = new Float64Array(2 * size);
  const low = new Float64Array(2 * size);
  const small = [0, 1, 2, 3].map(() => new Int32Array(2 * size).fill(NONE)); // smallest waiting number, by packing time
  const place = new Array(n);
  let total = 0;
  let before = 0;
  for (let x = 0; x < n; x++) {
    const i = queue[x];
    total += p[i];
    if (total > d[i]) return [];
    place[i] = x;
    step[size + x] = low[size + x] = d[i] - before - p[i];
    before = d[i];
    small[p[i]][size + x] = i + 1;
  }
  const pull = (x) => {
    step[x] = step[2 * x] + step[2 * x + 1];
    low[x] = Math.min(low[2 * x], step[2 * x] + low[2 * x + 1]);
  };
  for (let x = size - 1; x > 0; x--) {
    pull(x);
    for (let t = 1; t <= 3; t++) small[t][x] = Math.min(small[t][2 * x], small[t][2 * x + 1]);
  }
  const change = (x, more) => {
    step[x] += more;
    low[x] += more;
    for (x >>= 1; x > 0; x >>= 1) pull(x);
  };
  const order = [];
  let now = 0;
  for (let round = 0; round < n; round++) {
    let best = NONE;
    for (let t = 1; t <= 3; t++) {
      if (low[1] >= now + t) {
        best = Math.min(best, small[t][1]);
        continue;
      }
      let x = 1;
      let done = 0;
      while (x < size) {
        x *= 2;
        if (done + low[x] >= now + t) {
          // the whole left half has enough slack
          done += step[x];
          best = Math.min(best, small[t][x]);
          x++;
        }
      }
      best = Math.min(best, small[t][x]);
    }
    const i = best - 1;
    now += p[i];
    order.push(best);
    const own = small[p[i]];
    const leaf = size + place[i];
    own[leaf] = NONE;
    for (let x = leaf >> 1; x > 0; x >>= 1) own[x] = Math.min(own[2 * x], own[2 * x + 1]);
    change(leaf, p[i] + FAR);
    change(leaf + 1, -FAR);
  }
  return order;
}

const n = data[0];
const p = [];
const d = [];
for (let i = 0; i < n; i++) {
  p.push(data[1 + 2 * i]);
  d.push(data[2 + 2 * i]);
}
const order = servingList(n, p, d);
console.log(order.length === 0 ? "-1" : order.join(" "));
