const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function powmod(a, e, m) {
  let r = 1n % m;
  a %= m;
  while (e > 0n) {
    if (e & 1n) r = (r * a) % m;
    a = (a * a) % m;
    e >>= 1n;
  }
  return r;
}

function isPrime(n) {
  const bases = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];
  if (n < 2n) return false;
  for (const p of bases) if (n % p === 0n) return n === p;
  let d = n - 1n;
  let s = 0;
  while (!(d & 1n)) {
    d >>= 1n;
    s++;
  }
  for (const a of bases) {
    let x = powmod(a, d, n);
    if (x === 1n || x === n - 1n) continue;
    let good = false;
    for (let j = 1; j < s && !good; j++) {
      x = (x * x) % n;
      good = x === n - 1n;
    }
    if (!good) return false;
  }
  return true;
}

// n is a BigInt. Return [p, k] with p prime, k >= 1 and p^k == n, or [-1, -1].
function mosaicLevel(n) {
  for (let k = 59; k >= 1; k--) {
    let r = n;
    if (k > 1) {
      r = BigInt(Math.round(Math.pow(Number(n), 1 / k)));
      const e = BigInt(k);
      while (r > 0n && r ** e > n) r--;
      while ((r + 1n) ** e <= n) r++;
    }
    if (r ** BigInt(k) === n) return isPrime(r) ? [r, k] : [-1, -1];
  }
  return [-1, -1];
}

console.log(data.slice(1).map((w) => mosaicLevel(BigInt(w)).join(" ")).join("\n"));
