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
  const n = a.length;
  const band = (ka, kb) => {
    const v = a.map((x, i) => ka * x + kb * b[i]);
    return { low: v.map((x, i) => x - r[i]), high: v.map((x, i) => x + r[i]) };
  };
  const east = band(1, 0);
  const north = band(0, 1);
  const diagonal = band(1, 1);
  const west = band(-1, 0);
  let apart = oneWay(east) + oneWay(diagonal) + oneWay(north);
  apart -= twoWays(east, diagonal);
  apart -= twoWays(diagonal, north);
  apart -= twoWays(north, west);
  return (n * (n - 1)) / 2 - apart;
}

const n = data[0];
const a = [];
const b = [];
const r = [];
for (let i = 0; i < n; i++) {
  a.push(data[3 * i + 1]);
  b.push(data[3 * i + 2]);
  r.push(data[3 * i + 3]);
}
console.log(String(sharingPairs(a, b, r)));
