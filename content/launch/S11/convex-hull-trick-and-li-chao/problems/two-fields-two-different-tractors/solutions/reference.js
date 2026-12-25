const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A line is [slope, height, tractor]. Returns [lower hull, the lines left out].
function hullOf(lines) {
  lines.sort((p, r) => r[0] - p[0] || p[1] - r[1]);
  const kept = [];
  const left = [];
  for (const line of lines) {
    if (kept.length && kept[kept.length - 1][0] === line[0]) {
      left.push(line);
      continue;
    }
    while (kept.length >= 2) {
      const first = kept[kept.length - 2];
      const last = kept[kept.length - 1];
      // the products reach 10^18, so compare them exactly
      if (BigInt(line[1] - first[1]) * BigInt(first[0] - last[0]) > BigInt(last[1] - first[1]) * BigInt(first[0] - line[0])) break;
      left.push(kept.pop());
    }
    kept.push(line);
  }
  return [kept, left];
}

function lowest(hull, x) {
  let lo = 0;
  let hi = hull.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (hull[mid + 1][0] * x + hull[mid + 1][1] < hull[mid][0] * x + hull[mid][1]) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// Return the array of q smallest totals. Every total is below 2^53.
function twoFields(n, q, fee, rate, a, b) {
  const [hull, rest] = hullOf(fee.map((f, i) => [rate[i], f, i]));
  const [second] = hullOf(rest);
  const two = (x) => {
    const k = lowest(hull, x);
    const value = (line) => line[0] * x + line[1];
    let other = Infinity;
    if (k > 0) other = Math.min(other, value(hull[k - 1]));
    if (k + 1 < hull.length) other = Math.min(other, value(hull[k + 1]));
    if (second.length) other = Math.min(other, value(second[lowest(second, x)]));
    return [value(hull[k]), hull[k][2], other];
  };
  const out = [];
  for (let i = 0; i < q; i++) {
    const p = two(a[i]);
    const r = two(b[i]);
    out.push(p[1] !== r[1] ? p[0] + r[0] : Math.min(p[0] + r[2], p[2] + r[0]));
  }
  return out;
}

const n = data[0];
const q = data[1];
const column = (start, count, k) => Array.from({ length: count }, (_, i) => data[start + 2 * i + k]);
console.log(twoFields(n, q, column(2, n, 0), column(2, n, 1), column(2 + 2 * n, q, 0), column(2 + 2 * n, q, 1)).join("\n"));
