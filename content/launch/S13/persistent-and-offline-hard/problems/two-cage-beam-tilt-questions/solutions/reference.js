const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w[0..n-1] are the weights, plans[j] is [l, r, x]. Return the answers.
function smallestTilt(n, k, w, plans) {
  const size = 2 * k + 1;
  // The tilts at the cut joined with tilt s at point p: bits 0..30 in low, bits 31..60 in high.
  const low = new Int32Array((n + 1) * size);
  const high = new Int32Array((n + 1) * size);
  const answer = new Array(plans.length).fill(-1);
  const step = (from, to, weight) => {
    const a = from * size;
    const b = to * size;
    for (let s = 0; s < size; s++) {
      let x = 0;
      let y = 0;
      if (s >= weight) {
        x = low[a + s - weight];
        y = high[a + s - weight];
      }
      if (s + weight < size) {
        x |= low[a + s + weight];
        y |= high[a + s + weight];
      }
      low[b + s] = x;
      high[b + s] = y;
    }
  };
  const solve = (lo, hi, ids) => {
    if (ids.length === 0) return;
    const cut = (lo + hi) >> 1;
    for (let s = 0; s < size; s++) {
      low[cut * size + s] = s < 31 ? 1 << s : 0;
      high[cut * size + s] = s < 31 ? 0 : 1 << (s - 31);
    }
    for (let p = cut - 1; p >= lo; p--) step(p + 1, p, w[p]);
    for (let p = cut + 1; p <= hi; p++) step(p - 1, p, w[p - 1]);
    const left = [];
    const right = [];
    for (const j of ids) {
      const [l, r, x] = plans[j];
      if (r < cut) left.push(j);
      else if (l - 1 > cut) right.push(j);
      else {
        const a = low[(l - 1) * size + x + k];
        const b = high[(l - 1) * size + x + k];
        const joined = (s) => ((low[r * size + s] & a) | (high[r * size + s] & b)) !== 0;
        for (let d = 0; d <= k; d++) {
          if (joined(k + d) || joined(k - d)) {
            answer[j] = d;
            break;
          }
        }
      }
    }
    solve(lo, cut - 1, left);
    solve(cut + 1, hi, right);
  };
  solve(0, n, plans.map((_, j) => j));
  return answer;
}

const [n, q, k] = data;
const w = data.slice(3, 3 + n);
const plans = [];
for (let j = 0, at = 3 + n; j < q; j++, at += 3) plans.push([data[at], data[at + 1], data[at + 2]]);
console.log(smallestTilt(n, k, w, plans).join("\n"));
