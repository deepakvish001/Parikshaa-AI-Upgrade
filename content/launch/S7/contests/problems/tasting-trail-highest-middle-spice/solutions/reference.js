const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// s[i] is the spice of counter i (1-based); lane k goes from from[k] to to[k], from[k] < to[k].
// Return the largest middle spice over trails from 1 to n, or -1.
function bestMiddle(n, s, from, to) {
  const m = from.length;
  const head = new Int32Array(n + 1).fill(-1);
  const next = new Int32Array(m);
  for (let k = 0; k < m; k++) {
    next[k] = head[to[k]];
    head[to[k]] = k;
  }
  const levels = Int32Array.from(s.slice(1)).sort();
  const far = -1000000000;
  const total = new Int32Array(n + 1);
  const solve = (x) => {
    total[1] = s[1] >= x ? 1 : -1;
    for (let v = 2; v <= n; v++) {
      let best = far;
      for (let k = head[v]; k >= 0; k = next[k]) if (total[from[k]] > best) best = total[from[k]];
      total[v] = best > far ? best + (s[v] >= x ? 1 : -1) : far;
    }
    return total[n];
  };
  if (solve(1) === far) return -1;
  let low = 0, high = n - 1;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (solve(levels[mid]) > 0) low = mid;
    else high = mid - 1;
  }
  return levels[low];
}

const n = data[0];
const m = data[1];
const s = [0, ...data.slice(2, n + 2)];
const from = [];
const to = [];
for (let k = 0; k < m; k++) {
  from.push(data[n + 2 + 2 * k]);
  to.push(data[n + 3 + 2 * k]);
}
console.log(String(bestMiddle(n, s, from, to)));
