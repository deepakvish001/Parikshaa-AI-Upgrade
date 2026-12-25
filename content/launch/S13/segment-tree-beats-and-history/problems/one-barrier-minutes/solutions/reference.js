const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each event is [1, t, l, r], [2, t, k] or [3, t, l, r]. Return the answers in order.
function slowMinutes(n, events) {
  let size = 1;
  while (size < n) size *= 2;
  const low = new Int32Array(2 * size), atLow = new Int32Array(2 * size);
  const above = new Int32Array(2 * size), add = new Int32Array(2 * size);
  const slow = new Float64Array(2 * size);
  const timeLow = new Float64Array(2 * size), timeAbove = new Float64Array(2 * size);
  const pull = (x) => {
    slow[x] = slow[2 * x] + slow[2 * x + 1];
    low[x] = Math.min(low[2 * x], low[2 * x + 1]);
    atLow[x] = above[x] = 0;
    for (let c = 2 * x; c <= 2 * x + 1; c++) {
      if (low[c] === low[x]) {
        atLow[x] += atLow[c];
        above[x] += above[c];
      } else if (low[c] === low[x] + 1) {
        above[x] += atLow[c];
      }
    }
  };
  const apply = (x, lowTime, aboveTime, change) => {
    slow[x] += lowTime * atLow[x] + aboveTime * above[x];
    timeLow[x] += lowTime;
    timeAbove[x] += aboveTime;
    low[x] += change;
    add[x] += change;
  };
  const push = (x) => {
    const least = Math.min(low[2 * x], low[2 * x + 1]);
    for (let c = 2 * x; c <= 2 * x + 1; c++) {
      const shift = low[c] - least;
      if (shift === 0) apply(c, timeLow[x], timeAbove[x], add[x]);
      else if (shift === 1) apply(c, timeAbove[x], 0, add[x]);
      else apply(c, 0, 0, add[x]);
    }
    timeLow[x] = timeAbove[x] = add[x] = 0;
  };
  const update = (x, lo, hi, l, r, change) => {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
      apply(x, 0, 0, change);
      return;
    }
    push(x);
    const mid = (lo + hi) >> 1;
    update(2 * x, lo, mid, l, r, change);
    update(2 * x + 1, mid + 1, hi, l, r, change);
    pull(x);
  };
  const ask = (x, lo, hi, l, r) => {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) return slow[x];
    push(x);
    const mid = (lo + hi) >> 1;
    return ask(2 * x, lo, mid, l, r) + ask(2 * x + 1, mid + 1, hi, l, r);
  };
  for (let i = 0; i < size; i++) {
    if (i < n) atLow[size + i] = 1;
    else low[size + i] = 1000000000;
  }
  for (let x = size - 1; x > 0; x--) pull(x);
  const out = [];
  let clock = 0;
  for (const [kind, t, a, b] of events) {
    if (low[1] === 1) apply(1, t - clock, 0, 0);
    else if (low[1] === 0) apply(1, 0, t - clock, 0);
    clock = t;
    if (kind === 1) {
      update(1, 1, size, a, b, 1);
    } else if (kind === 2) {
      const team = events[a - 1];
      update(1, 1, size, team[2], team[3], -1);
    } else {
      out.push(ask(1, 1, size, a, b));
    }
  }
  return out;
}

const [n, q] = data;
let at = 2;
const events = [];
for (let i = 0; i < q; i++) {
  const size = data[at] === 2 ? 3 : 4;
  events.push(data.slice(at, at + size));
  at += size;
}
console.log(slowMinutes(n, events).join("\n"));
