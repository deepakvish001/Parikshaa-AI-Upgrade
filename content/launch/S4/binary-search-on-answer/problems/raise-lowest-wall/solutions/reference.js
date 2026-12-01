const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const B = BigInt(data[1]);
// Heights, bags and the levels go up to about 10^18, past 2^53, so everything is BigInt.
const h = [];
for (let i = 0; i < n; i++) h.push(BigInt(data[2 + i]));
function bagsNeededUpTo(x) {
  let need = 0n;
  for (let i = 0; i < n; i++) {
    if (h[i] < x) {
      need += x - h[i];
      if (need > B) return need;
    }
  }
  return need;
}
let low = h[0];
for (const v of h) if (v < low) low = v;
// "last true": the largest x with bagsNeededUpTo(x) <= B
let lo = low, hi = low + B, ans = low;
while (lo <= hi) {
  const mid = lo + (hi - lo) / 2n;
  if (bagsNeededUpTo(mid) <= B) {
    ans = mid;
    lo = mid + 1n;
  } else {
    hi = mid - 1n;
  }
}
process.stdout.write(ans.toString() + "\n");
