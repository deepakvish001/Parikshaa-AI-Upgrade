const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mulMod(a, b) {
  return ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;
}

function power(b, e) {
  let r = 1;
  b %= MOD;
  while (e > 0) {
    if (e % 2) r = mulMod(r, b);
    b = mulMod(b, b);
    e = Math.floor(e / 2);
  }
  return r;
}

function distinctBadges(n, s, k) {
  let a = n, b = s;
  while (b) [a, b] = [b, a % b];
  const g = a, len = n / g;
  const divs = [[1, 1]];
  let rest = len;
  for (let p = 2; rest > 1; p++) {
    if (p * p > rest) p = rest;
    if (rest % p) continue;
    const old = divs.length;
    let pw = 1;
    while (rest % p === 0) {
      rest /= p;
      pw *= p;
      for (let i = 0; i < old; i++) divs.push([divs[i][0] * pw, divs[i][1] * (pw / p) * (p - 1)]);
    }
  }
  let total = 0;
  for (const [e, phi] of divs) total = (total + mulMod(phi % MOD, power(k, g * (len / e)))) % MOD;
  return mulMod(total, power(len, MOD - 2));
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(distinctBadges(data[3 * i + 1], data[3 * i + 2], data[3 * i + 3]));
console.log(out.join("\n"));
