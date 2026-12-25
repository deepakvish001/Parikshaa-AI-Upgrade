const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// bend[i] is the seam after panel i, cost[i][h] a hole, both from 0. Return the smallest total.
function cheapestRing(n, m, bend, cost) {
  // best cost up to a hole; the same when the cable may still slide along the panel
  const exact = cost.map(() => new Float64Array(m));
  const eased = cost.map(() => new Float64Array(m));
  let best = Infinity;

  // the best ring through height start of panel 0; in panel i it stays in low[i]..high[i]
  function lap(start, low, high, path) {
    let a = start;
    let b = start;
    for (let i = 0; i < n; i++) {
      const now = exact[i];
      const soft = eased[i];
      const row = cost[i];
      if (i === 0) now[start] = row[start];
      else {
        const before = eased[i - 1];
        const w = bend[i - 1];
        for (let x = low[i]; x <= high[i]; x++) {
          const y = x < a ? a : x > b ? b : x;
          now[x] = row[x] + before[y] + w * Math.abs(x - y);
        }
        a = low[i];
        b = high[i];
      }
      const w = bend[i];
      soft[a] = now[a];
      for (let x = a + 1; x <= b; x++) soft[x] = Math.min(now[x], soft[x - 1] + w);
      for (let x = b - 1; x >= a; x--) soft[x] = Math.min(soft[x], soft[x + 1] + w);
    }
    let total = 0;
    let x = start;
    path[0] = start;
    for (let i = n - 1; i > 0; i--) {
      const now = exact[i];
      const soft = eased[i];
      const w = bend[i];
      let y = Math.min(Math.max(x, low[i]), high[i]);
      if (i === n - 1) total = soft[y] + w * Math.abs(x - y);
      while (soft[y] !== now[y]) {
        if (y > low[i] && soft[y - 1] + w === soft[y]) y--;
        else y++;
      }
      path[i] = x = y;
    }
    return total;
  }

  function solve(left, right, low, high) {
    if (left > right) return;
    const start = (left + right) >> 1;
    const path = new Int32Array(n);
    best = Math.min(best, lap(start, low, high, path));
    solve(left, start - 1, low, path);
    solve(start + 1, right, path, high);
  }

  solve(0, m - 1, new Int32Array(n), new Int32Array(n).fill(m - 1));
  return best;
}

const [n, m] = data;
const bend = data.slice(2, 2 + n);
const cost = [];
for (let i = 0; i < n; i++) cost.push(data.slice(2 + n + i * m, 2 + n + (i + 1) * m));
console.log(cheapestRing(n, m, bend, cost));
