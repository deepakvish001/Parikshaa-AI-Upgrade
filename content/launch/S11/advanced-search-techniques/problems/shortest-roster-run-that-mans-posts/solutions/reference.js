const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [length, start] with start from 1, or [-1] when no block works.
function shortestRun(s, r) {
  const need = Int32Array.from(r).sort();
  const m = need.length;
  const n = s.length;
  let size = 1;
  while (size < m) size *= 2;
  const low = new Int32Array(2 * size).fill(1000000000);
  const lazy = new Int32Array(2 * size);
  for (let j = 0; j < m; j++) low[size + j] = j - m;
  for (let k = size - 1; k > 0; k--) low[k] = Math.min(low[2 * k], low[2 * k + 1]);
  const add = (count, value) => {
    if (count === 0) return;
    let k = size + count - 1;
    low[k] += value;
    lazy[k] += value;
    while (k > 1) {
      if (k & 1) {
        low[k - 1] += value;
        lazy[k - 1] += value;
      }
      k >>= 1;
      low[k] = Math.min(low[2 * k], low[2 * k + 1]) + lazy[k];
    }
  };
  const able = s.map((x) => {
    let a = 0;
    let b = m;
    while (a < b) {
      const mid = (a + b) >> 1;
      if (need[mid] <= x) a = mid + 1;
      else b = mid;
    }
    return a;
  });
  let best = [-1];
  let left = 0;
  for (let right = 0; right < n; right++) {
    add(able[right], 1);
    while (low[1] >= 0) {
      const length = right - left + 1;
      if (best.length === 1 || length < best[0]) best = [length, left + 1];
      add(able[left], -1);
      left++;
    }
  }
  return best;
}

const n = data[0];
console.log(shortestRun(data.slice(2, 2 + n), data.slice(2 + n)).join(" "));
