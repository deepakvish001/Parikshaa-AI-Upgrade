const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// samples[i] = [t, x, d, v]. Return the largest earning.
function bestEarning(c, samples) {
  const items = samples.slice().sort((a, b) => a[2] - b[2] || a[0] - b[0]);
  const n = items.length;
  const W = 100001;
  const gain = new Float64Array(n);
  const best = new Float64Array(n);
  const top = new Float64Array(W + 1).fill(-Infinity);
  // walks to a larger place; the place is x or, for walks to the left, W - x
  const sweep = (line, mid, flip) => {
    for (const i of line) {
      const place = flip ? W - items[i][1] : items[i][1];
      if (i < mid) {
        const value = best[i] + c * place;
        for (let k = place; k <= W; k += k & -k) if (top[k] < value) top[k] = value;
      } else {
        let value = -Infinity;
        for (let k = place; k > 0; k -= k & -k) if (top[k] > value) value = top[k];
        value -= c * place;
        if (value > gain[i]) gain[i] = value;
      }
    }
    for (const i of line) {
      if (i >= mid) continue;
      for (let k = flip ? W - items[i][1] : items[i][1]; k <= W; k += k & -k) top[k] = -Infinity;
    }
  };
  // ahead: the items lo..hi-1 by t - x, behind: by t + x
  const solve = (lo, hi, ahead, behind) => {
    if (hi - lo === 1) {
      best[lo] = gain[lo] + items[lo][3];
      return;
    }
    const mid = (lo + hi) >> 1;
    solve(lo, mid, ahead.filter((i) => i < mid), behind.filter((i) => i < mid));
    sweep(ahead, mid, false);
    sweep(behind, mid, true);
    solve(mid, hi, ahead.filter((i) => i >= mid), behind.filter((i) => i >= mid));
  };
  const all = items.map((_, i) => i);
  solve(
    0,
    n,
    all.slice().sort((i, j) => items[i][0] - items[i][1] - (items[j][0] - items[j][1]) || i - j),
    all.slice().sort((i, j) => items[i][0] + items[i][1] - (items[j][0] + items[j][1]) || i - j),
  );
  let answer = 0;
  for (const b of best) answer = Math.max(answer, b);
  return answer;
}

const [n, c] = data;
const samples = [];
for (let i = 0; i < n; i++) samples.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(bestEarning(c, samples));
