const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Pick / not-pick over the items w[i..end-1]: append the sum of every choice to out.
// Sums stay below 3.6 * 10^13 < 2^53, so a Number is exact.
function listSums(w, i, end, s, out) {
  if (i === end) {
    out.push(s);
    return;
  }
  listSums(w, i + 1, end, s + w[i], out);
  listSums(w, i + 1, end, s, out);
}

// The index of the largest value <= target in the sorted array a, or -1.
function lastAtMost(a, target) {
  let lo = 0;
  let hi = a.length - 1;
  let ans = -1;
  while (lo <= hi) {
    const m = (lo + hi) >> 1;
    if (a[m] <= target) {
      ans = m;
      lo = m + 1;
    } else {
      hi = m - 1;
    }
  }
  return ans;
}

function bestLoad(w, W) {
  const n = w.length;
  const mid = Math.floor(n / 2);
  const first = [];
  const second = [];
  listSums(w, 0, mid, 0, first);
  listSums(w, mid, n, 0, second);
  const sorted = Float64Array.from(second).sort();
  let best = 0;
  for (const x of first) {
    if (x > W) continue;
    const y = sorted[lastAtMost(sorted, W - x)];
    if (x + y > best) best = x + y;
  }
  return best;
}

const n = data[0];
const W = data[1];
const w = data.slice(2, 2 + n);
process.stdout.write(String(bestLoad(w, W)) + "\n");
