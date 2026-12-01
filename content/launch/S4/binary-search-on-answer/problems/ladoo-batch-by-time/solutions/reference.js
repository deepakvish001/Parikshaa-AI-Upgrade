const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const P = BigInt(data[1]);
// Minutes go up to 10^18, past 2^53, so they are BigInt. A batch count T / t[i] is at most
// P <= 10^9 per machine (T is never above min(t) * P), so it is turned back into a Number.
const t = [];
for (let i = 0; i < n; i++) t.push(BigInt(data[2 + i]));
const Pn = Number(P);
function batchesUpTo(T) {
  let got = 0;
  for (let i = 0; i < n; i++) {
    got += Number(T / t[i]);
    if (got >= Pn) return got;
  }
  return got;
}
let fastest = t[0];
for (const x of t) if (x < fastest) fastest = x;
// "first true": the smallest T with batchesUpTo(T) >= P
let lo = 1n, hi = fastest * P, ans = hi;
while (lo <= hi) {
  const mid = lo + (hi - lo) / 2n;
  if (batchesUpTo(mid) >= Pn) {
    ans = mid;
    hi = mid - 1n;
  } else {
    lo = mid + 1n;
  }
}
process.stdout.write(ans.toString() + "\n");
