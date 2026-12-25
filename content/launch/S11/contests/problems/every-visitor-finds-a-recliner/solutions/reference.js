const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;
// a * b mod MOD without leaving the exact integers of a double
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function countChoices(p) {
  const n = p.length;
  const inverse = new Array(n + 1).fill(1), share = new Array(n + 1).fill(1), b = new Int32Array(n + 1);
  let factorial = 1;
  for (let i = 2; i <= n; i++) {
    factorial = mul(factorial, i);
    inverse[i] = (MOD - mul(Math.floor(MOD / i), inverse[MOD % i])) % MOD;
    share[i] = mul(share[i - 1], inverse[i]);
  }
  b[0] = 1;
  for (let k = 1; k <= n; k++) {
    const u = (MOD - (p[n - k] % MOD)) % MOD;
    let power = 1, part = 0;
    for (let m = 1; m <= k; m++) {
      power = mul(power, u);
      part = (part + mul(mul(power, share[m]), b[k - m])) % MOD;
    }
    b[k] = (MOD - part) % MOD;
  }
  return mul(b[n], factorial);
}

console.log(String(countChoices(data.slice(1))));
