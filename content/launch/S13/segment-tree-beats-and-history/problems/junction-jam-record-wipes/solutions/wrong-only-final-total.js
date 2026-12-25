const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each event is [1, l, r, v], [2, l, r] or [3, l, r]. Return the answers in order.
function jamRecords(n, score, events) {
  let size = 1;
  while (size < n) size *= 2;
  const cur = new Float64Array(2 * size).fill(-1e18);
  cur.set(score, size);
  for (let x = size - 1; x > 0; x--) cur[x] = Math.max(cur[2 * x], cur[2 * x + 1]);
  const best = cur.slice();
  const total = new Float64Array(2 * size);
  const high = new Float64Array(2 * size);
  const wiped = new Uint8Array(2 * size);
  const apply = (x, add, top, wipe) => {
    if (wipe) {
      best[x] = cur[x] + top;
      high[x] = total[x] + top;
      wiped[x] = 1;
    } else {
      best[x] = Math.max(best[x], cur[x] + top);
      high[x] = Math.max(high[x], total[x] + top);
    }
    cur[x] += add;
    total[x] += add;
  };
  const push = (x) => {
    apply(2 * x, total[x], Math.max(total[x], 0), wiped[x]);
    apply(2 * x + 1, total[x], Math.max(total[x], 0), wiped[x]);
    total[x] = high[x] = wiped[x] = 0;
  };
  const update = (x, lo, hi, l, r, add, wipe) => {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
      apply(x, add, Math.max(add, 0), wipe);
      return;
    }
    push(x);
    const mid = (lo + hi) >> 1;
    update(2 * x, lo, mid, l, r, add, wipe);
    update(2 * x + 1, mid + 1, hi, l, r, add, wipe);
    cur[x] = Math.max(cur[2 * x], cur[2 * x + 1]);
    best[x] = Math.max(best[2 * x], best[2 * x + 1]);
  };
  const ask = (x, lo, hi, l, r) => {
    if (r < lo || hi < l) return -Infinity;
    if (l <= lo && hi <= r) return best[x];
    push(x);
    const mid = (lo + hi) >> 1;
    return Math.max(ask(2 * x, lo, mid, l, r), ask(2 * x + 1, mid + 1, hi, l, r));
  };
  const out = [];
  for (const [kind, l, r, v] of events) {
    if (kind === 1) update(1, 1, size, l, r, v, 0);
    else if (kind === 2) update(1, 1, size, l, r, 0, 1);
    else out.push(ask(1, 1, size, l, r));
  }
  return out;
}

const [n, k, q] = data;
const score = Array.from({ length: n }, (_, i) => data[3 + (i % k)]);
let at = 3 + k;
const events = [];
for (let i = 0; i < q; i++) {
  const size = data[at] === 1 ? 4 : 3;
  events.push(data.slice(at, at + size));
  at += size;
}
console.log(jamRecords(n, score, events).join("\n"));
