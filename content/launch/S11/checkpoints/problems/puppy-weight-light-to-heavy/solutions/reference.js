const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countRecoveries(w, queries) {
  const n = w.length;
  const q = queries.length;
  const live = new Float64Array(4 * n);
  const past = new Float64Array(4 * n);
  const lazy = new Float64Array(4 * n);
  const apply = (k, t) => {
    past[k] += t * live[k];
    lazy[k] += t;
  };
  const down = (k) => {
    apply(2 * k, lazy[k]);
    apply(2 * k + 1, lazy[k]);
    lazy[k] = 0;
  };
  const change = (k, lo, hi, pos, value) => {
    if (lo === hi) {
      live[k] = value;
      return;
    }
    down(k);
    const mid = (lo + hi) >> 1;
    if (pos <= mid) change(2 * k, lo, mid, pos, value);
    else change(2 * k + 1, mid + 1, hi, pos, value);
    live[k] = live[2 * k] + live[2 * k + 1];
    past[k] = past[2 * k] + past[2 * k + 1];
  };
  const tick = (k, lo, hi, l, r) => {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
      apply(k, 1);
      return;
    }
    const mid = (lo + hi) >> 1;
    tick(2 * k, lo, mid, l, r);
    tick(2 * k + 1, mid + 1, hi, l, r);
    past[k] = past[2 * k] + past[2 * k + 1] + lazy[k] * live[k];
  };
  const total = (k, lo, hi, l, r) => {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) return past[k];
    down(k);
    const mid = (lo + hi) >> 1;
    return total(2 * k, lo, mid, l, r) + total(2 * k + 1, mid + 1, hi, l, r);
  };
  const asked = Array.from({ length: n }, () => []);
  for (let i = 0; i < q; i++) asked[queries[i][1] - 1].push(i);
  const answer = new Array(q).fill(0);
  const low = [];
  const high = [];
  for (let j = 0; j < n; j++) {
    while (low.length > 0 && w[low[low.length - 1]] > w[j]) change(1, 0, n - 1, low.pop(), 0);
    low.push(j);
    change(1, 0, n - 1, j, 1);
    while (high.length > 0 && w[high[high.length - 1]] <= w[j]) high.pop();
    const start = high.length === 0 ? 0 : high[high.length - 1] + 1;
    high.push(j);
    tick(1, 0, n - 1, start, j);
    for (const i of asked[j]) answer[i] = total(1, 0, n - 1, queries[i][0] - 1, j);
  }
  return answer;
}

const n = data[0];
const q = data[1];
const w = data.slice(2, 2 + n);
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(countRecoveries(w, queries).join("\n"));
