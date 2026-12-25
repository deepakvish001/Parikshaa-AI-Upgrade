const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}
function countSwaps(n, L) {
  const inverse = new Int32Array(n + 1).fill(1);
  for (let i = 2; i <= n; i++) inverse[i] = MOD - mul(Math.floor(MOD / i), inverse[MOD % i]);
  const share = new Int32Array(n + 1);
  share[0] = 1;
  let running = 0;
  let factorial = 1;
  for (let m = 1; m <= n; m++) {
    if (m >= L) running = (running + share[m - L]) % MOD;
    share[m] = mul(running, inverse[m]);
    factorial = mul(factorial, m);
  }
  return mul(share[n], factorial);
}

console.log(countSwaps(data[0], data[1]));
