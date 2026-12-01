const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MOD = 1000000007n;

// Sum of (max - min) over all stretches, modulo 10^9 + 7. Each element adds
// a[t] * (t - p) * (i - t) to the sum of maximums (or minimums). Ties: p stops at a strictly
// bigger (smaller) value, i at an equal or bigger (smaller) one.
// The products pass 2^53, so the sums are BigInt; the counts stay plain numbers.
function totalSwing(a) {
  const n = a.length;
  const st = new Int32Array(n + 1);
  let top = -1;
  let sumMax = 0n;
  for (let i = 0; i <= n; i++) {
    while (top >= 0 && (i === n || a[st[top]] <= a[i])) {
      const t = st[top--];
      const p = top >= 0 ? st[top] : -1;
      sumMax += BigInt(a[t]) * BigInt((t - p) * (i - t));
    }
    st[++top] = i;
  }
  top = -1;
  let sumMin = 0n;
  for (let i = 0; i <= n; i++) {
    while (top >= 0 && (i === n || a[st[top]] >= a[i])) {
      const t = st[top--];
      const p = top >= 0 ? st[top] : -1;
      sumMin += BigInt(a[t]) * BigInt((t - p) * (i - t));
    }
    st[++top] = i;
  }
  return (sumMax - sumMin) % MOD;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(String(totalSwing(a)) + "\n");
