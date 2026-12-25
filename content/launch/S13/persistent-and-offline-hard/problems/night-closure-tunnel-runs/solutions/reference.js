const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tunnels[i - 1] = [a, b] of tunnel i. Return the number of safe runs.
function countRuns(n, k, tunnels) {
  const m = tunnels.length;
  const up = Int32Array.from({ length: n + 1 }, (_, i) => i);
  const many = new Int32Array(n + 1).fill(1);
  const hung = [];
  const join = (i) => {
    let [a, b] = tunnels[i - 1];
    while (up[a] !== a) a = up[a];
    while (up[b] !== b) b = up[b];
    if (a === b) return false;
    if (many[a] > many[b]) [a, b] = [b, a];
    up[a] = b;
    many[b] += many[a];
    hung.push(a);
    return true;
  };
  const undo = (mark) => {
    while (hung.length > mark) {
      const a = hung.pop();
      many[up[a]] -= many[a];
      up[a] = a;
    }
  };
  // front, back: the tunnels that join two groups when they are opened from the first or from the last one on
  const front = new Array(m + 1).fill(false);
  const back = new Array(m + 1).fill(false);
  for (let i = 1; i <= m; i++) front[i] = join(i);
  if (n - hung.length > k) return 0;
  undo(0);
  for (let i = m; i >= 1; i--) back[i] = join(i);
  undo(0);
  const limit = n - k; // at most k groups means at least this many joins
  let total = 0;
  // open now: the tunnels before lo and after last; no l in lo..hi has a safe r above last
  const solve = (lo, hi, last) => {
    if (lo > hi) return;
    if (hung.length >= limit) {
      total += ((hi - lo + 1) * (2 * last - lo - hi + 2)) / 2;
      return;
    }
    const mark = hung.length;
    const mid = (lo + hi) >> 1;
    let r = last;
    for (let i = lo; i < mid; i++) if (front[i]) join(i);
    while (hung.length < limit) {
      if (back[r]) join(r);
      r--;
    }
    total += r - mid + 1;
    undo(mark);
    for (let i = r + 1; i <= last; i++) if (back[i]) join(i);
    solve(lo, mid - 1, r);
    undo(mark);
    for (let i = lo; i <= mid; i++) if (front[i]) join(i);
    solve(mid + 1, hi, last);
    undo(mark);
  };
  solve(1, m, m);
  return total;
}

const [n, m, k] = data;
const tunnels = [];
for (let i = 0; i < m; i++) tunnels.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(countRuns(n, k, tunnels));
