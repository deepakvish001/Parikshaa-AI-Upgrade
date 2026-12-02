const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

// x * y mod MOD for x, y < MOD, without passing 2^53: split y into 15-bit halves.
function mulMod(x, y) {
  return ((x * (y >>> 15)) % MOD * 32768 + x * (y & 32767)) % MOD;
}

function powerMod(base, exp) {
  let result = 1;
  base %= MOD;
  while (exp > 0) {
    if (exp % 2 === 1) result = mulMod(result, base);
    base = mulMod(base, base);
    exp = Math.floor(exp / 2);
  }
  return result;
}

let pos = 0;
const n = data[pos++], q = data[pos++];
const pre = new Float64Array(n + 1);   // pre[i] = (a[1] + ... + a[i]) mod MOD, always below 2^31
for (let i = 1; i <= n; i++) pre[i] = (pre[i - 1] + data[pos++]) % MOD;
const out = [];
for (let k = 0; k < q; k++) {
  const l = data[pos++], r = data[pos++];
  const diff = ((pre[r] - pre[l - 1]) % MOD + MOD) % MOD;
  out.push(mulMod(diff, powerMod(r - l + 1, MOD - 2)));
}
process.stdout.write(out.join("\n") + "\n");
