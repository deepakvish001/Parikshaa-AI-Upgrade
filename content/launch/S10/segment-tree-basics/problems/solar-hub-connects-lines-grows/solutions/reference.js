const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[j] = [1, i, x] load of line i becomes x, [2, s, 0] trial from capacity s.
function hubRuns(load, events) {
  const all = load.slice();
  for (const [t, , x] of events) if (t === 1) all.push(x);
  const values = Float64Array.from(new Set(all)).sort();
  let size = 1;
  while (size <= values.length) size *= 2;
  const total = new Float64Array(2 * size);
  const count = new Int32Array(2 * size);
  const now = load.slice();
  const below = (limit) => {
    let lo = 0;
    let hi = values.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (values[mid] <= limit) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const put = (value, sign) => {
    for (let node = size + below(value) - 1; node > 0; node >>= 1) {
      total[node] += sign * value;
      count[node] += sign;
    }
  };
  for (const d of load) put(d, 1);
  const answers = [];
  for (const [t, a, b] of events) {
    if (t === 1) {
      put(now[a - 1], -1);
      put(b, 1);
      now[a - 1] = b;
      continue;
    }
    let capacity = a;
    let lines = 0;
    for (;;) {
      let have = 0;
      lines = 0;
      for (let lo = size, hi = size + below(capacity); lo < hi; lo >>= 1, hi >>= 1)
        if (hi & 1) {
          --hi;
          have += total[hi];
          lines += count[hi];
        }
      if (a + have === capacity) break;
      capacity = a + have;
    }
    answers.push([capacity, lines]);
  }
  return answers;
}

const [n, q] = data;
const load = data.slice(2, 2 + n);
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(hubRuns(load, events).map((p) => p.join(" ")).join("\n"));
