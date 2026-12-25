const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 998244353;
const mul = (a, b) => ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;

function power(b, bits) {
  let r = 1;
  for (let i = 0; i < bits.length; i++) {
    r = mul(r, r);
    if (bits[i] === "1") r = mul(r, b);
  }
  return r;
}

// k is a BigInt. Return the expected number of glowing stretches modulo 998244353.
function glowingStretches(n, k, left, right) {
  const ends = new Int32Array(n + 1);
  for (let j = 0; j < left.length; j++) {
    ends[left[j] - 1]++;
    ends[right[j]]++;
  }
  const inverse = (x) => power(x, (MOD - 2).toString(2));
  const share = inverse(left.length);
  const bits = k.toString(2);
  let total = 0;
  for (let gap = 0; gap <= n; gap++) {
    const base = (1 - mul((2 * ends[gap]) % MOD, share) + MOD) % MOD;
    total = (total + 1 - power(base, bits) + MOD) % MOD;
  }
  return mul(total, inverse(4));
}

const n = Number(data[0]);
const m = Number(data[1]);
const k = BigInt(data[2]);
const left = [];
const right = [];
for (let j = 0; j < m; j++) {
  left.push(Number(data[3 + 2 * j]));
  right.push(Number(data[4 + 2 * j]));
}
console.log(String(glowingStretches(n, k, left, right)));
