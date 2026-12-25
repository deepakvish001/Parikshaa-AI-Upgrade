const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007n;

// lo[i], hi[i] for coins 1..n (index 0 unused); reports holds [a, b, d]. Return one number per report, -1 if thrown away.
function weightLists(lo, hi, reports) {
  const n = lo.length - 1;
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const shift = new Array(n + 1).fill(0);
  const low = lo.slice(), high = hi.slice(), out = [];
  for (let i = 0; i <= n; i++) parent[i] = i;
  let total = 1n;
  for (let i = 1; i <= n; i++) total = (total * BigInt(hi[i] - lo[i] + 1)) % MOD;
  const inverseOf = (value) => {
    let x = BigInt(value) % MOD, r = 1n, e = MOD - 2n;
    for (; e > 0n; e >>= 1n, x = (x * x) % MOD) if (e & 1n) r = (r * x) % MOD;
    return r;
  };
  let sum = 0;
  const find = (x) => {
    sum = 0;
    while (parent[x] !== x) { sum += shift[x]; x = parent[x]; }
    return x;
  };
  for (const [a, b, d] of reports) {
    let ra = find(a);
    const pa = sum;
    let rb = find(b);
    const pb = sum;
    if (ra === rb) {
      out.push(pb - pa === d ? Number(total) : -1);
      continue;
    }
    let w = pa + d - pb;
    let left = Math.max(low[ra], low[rb] - w);
    let right = Math.min(high[ra], high[rb] - w);
    if (left > right) {
      out.push(-1);
      continue;
    }
    total = (total * BigInt(right - left + 1)) % MOD;
    total = (total * inverseOf(high[ra] - low[ra] + 1)) % MOD;
    total = (total * inverseOf(high[rb] - low[rb] + 1)) % MOD;
    if (size[ra] < size[rb]) {
      [ra, rb] = [rb, ra];
      left += w;
      right += w;
      w = -w;
    }
    parent[rb] = ra;
    shift[rb] = w;
    size[ra] += size[rb];
    low[ra] = left;
    high[ra] = right;
    out.push(Number(total));
  }
  return out;
}

const n = data[0], q = data[1];
const lo = [0], hi = [0];
for (let i = 0; i < n; i++) {
  lo.push(data[2 + 2 * i]);
  hi.push(data[3 + 2 * i]);
}
const reports = [];
for (let i = 0, pos = 2 + 2 * n; i < q; i++, pos += 3) reports.push([data[pos], data[pos + 1], data[pos + 2]]);
console.log(weightLists(lo, hi, reports).map((x) => (x < 0 ? "NO" : String(x))).join("\n"));
