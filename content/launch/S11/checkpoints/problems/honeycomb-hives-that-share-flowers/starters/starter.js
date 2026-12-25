const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lower(sorted, v) {
  let low = 0;
  let high = sorted.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (sorted[mid] < v) low = mid + 1;
    else high = mid;
  }
  return low;
}

function oneWay(d) {
  const ends = Float64Array.from(d.high).sort();
  let total = 0;
  for (const v of d.low) total += lower(ends, v);
  return total;
}

function twoWays(first, second) {
  const n = first.low.length;
  const keys = Float64Array.from(second.high).sort();
  const byEnd = first.high.map((v, i) => [v, second.high[i]]).sort((x, y) => x[0] - y[0]);
  const byStart = first.low.map((v, i) => [v, second.low[i]]).sort((x, y) => x[0] - y[0]);
  const tree = new Int32Array(n + 1);
  let total = 0;
  let at = 0;
  for (const [start, other] of byStart) {
    while (at < n && byEnd[at][0] < start) {
      for (let i = lower(keys, byEnd[at][1]) + 1; i <= n; i += i & -i) tree[i]++;
      at++;
    }
    for (let i = lower(keys, other); i > 0; i &= i - 1) total += tree[i];
  }
  return total;
}

function sharingPairs(a, b, r) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
