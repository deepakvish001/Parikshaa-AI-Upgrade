const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a is an array of BigInt; return a BigInt or a number
function bestLadles(n, a) {
  const MOD = 998244353n;
  const common = (x, y) => {
    while (y !== 0n) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x;
  };
  let x = a[0];
  // one entry for each divisor g built so far: the gcd of the jars that g does not divide, 0 when there are none
  const forced = [0n];
  for (let p = 2n; p <= 1000n; p++) {
    let e = 0;
    while (x % p === 0n) {
      x /= p;
      e++;
    }
    if (e === 0) continue;
    const low = new Array(e + 1).fill(0n); // low[t]: gcd of the jars with exactly t factors p; low[e]: with e or more
    for (let i = 1; i < n; i++) {
      let t = 0, rest = a[i];
      while (t < e && rest % p === 0n) {
        rest /= p;
        t++;
      }
      low[t] = common(low[t], a[i]);
    }
    const old = forced.length;
    let away = 0n;
    for (let t = 0; t < e; t++) {
      away = common(away, low[t]);
      for (let i = 0; i < old; i++) forced.push(common(forced[i], away));
    }
  }
  let biggest = 0n;
  for (let i = 1; i < n; i++) if (a[i] > biggest) biggest = a[i];
  let sum = 0n;
  for (const h of forced) sum += h > 0n ? h : biggest;
  return sum % MOD;
}

const n = Number(words[0]);
const a = words.slice(1, n + 1).map((w) => BigInt(Number(w)));
console.log(String(bestLadles(n, a)));
