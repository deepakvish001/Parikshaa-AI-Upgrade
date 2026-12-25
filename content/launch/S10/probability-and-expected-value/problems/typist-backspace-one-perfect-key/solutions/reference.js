const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;
const mul = (a, b) => ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;

// Return the n expected times modulo 998244353.
function timesWithPractice(n, a) {
  const inv = [0, 1];
  for (let x = 2; x <= 100; x++) inv.push((MOD - mul(Math.floor(MOD / x), inv[MOD % x])) % MOD);
  const grow = new Array(n);
  const pull = new Array(n);
  const result = new Array(n);
  let t = 0;
  let done = 0;
  for (let i = 0; i < n; i++) {
    grow[i] = mul(100, inv[a[i]]);
    pull[i] = mul(100 - a[i], inv[a[i]]);
    result[i] = done;
    t = (grow[i] + mul(pull[i], t)) % MOD;
    done = (done + t) % MOD;
  }
  let fixedPart = 0;
  let slope = 0;
  for (let i = n - 1; i >= 0; i--) {
    result[i] = (result[i] + 1 + fixedPart + slope) % MOD;
    fixedPart = (fixedPart + mul(1 + slope, grow[i])) % MOD;
    slope = mul(1 + slope, pull[i]);
  }
  return result;
}

const n = data[0];
console.log(timesWithPractice(n, data.slice(1, n + 1)).join(" "));
