const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function phiOf(n) {
  let result = n;
  for (let p = 2; p * p <= n; p++) {
    if (n % p !== 0) continue;
    result -= result / p;
    while (n % p === 0) n /= p;
  }
  if (n > 1) result -= result / n;
  return result;
}
function mulMod(x, y, mod) {
  const whole = x * y;
  if (whole <= Number.MAX_SAFE_INTEGER) return whole % mod;
  return (((x * (y >>> 16)) % mod) * 65536 + x * (y & 65535)) % mod;
}
function powMod(b, e, mod) {
  let r = 1 % mod;
  b %= mod;
  while (e > 0) {
    if (e % 2 === 1) r = mulMod(r, b, mod);
    b = mulMod(b, b, mod);
    e = Math.floor(e / 2);
  }
  return r;
}

function almanacValue(m, tokens) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
