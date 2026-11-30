const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MOD = 1000000007n;

// BigInt keeps x * diff exact: it can be about 10^15, past 2^53.
function spreadSum(a) {
  const n = a.length;
  // After sorting, the max of a subset is its item with the largest index, the min the smallest.
  const sorted = Float64Array.from(a).sort();
  // pow2[j] = 2^j mod MOD, built by doubling (it stays below 2^31, a Number is exact).
  const pow2 = new Array(n).fill(1);
  for (let j = 1; j < n; j++) pow2[j] = (pow2[j - 1] * 2) % 1000000007;
  let total = 0n;
  for (let i = 0; i < n; i++) {
    // a[i] is the max in 2^i subsets and the min in 2^(n - 1 - i) subsets.
    const diff = BigInt((pow2[i] - pow2[n - 1 - i] + 1000000007) % 1000000007);
    total = (total + BigInt(sorted[i]) * diff) % MOD;
  }
  return total;
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
process.stdout.write(String(spreadSum(a)) + "\n");
