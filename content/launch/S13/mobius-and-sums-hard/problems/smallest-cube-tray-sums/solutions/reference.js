const MOD = 1000000007;

// a * b modulo MOD for 0 <= a, b < MOD, without BigInt
function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// 1 + 2 + ... + x
function triangle(x) {
  const a = x % 2 === 0 ? x / 2 : x;
  const b = x % 2 === 0 ? x + 1 : (x + 1) / 2;
  return mul(a % MOD, b % MOD);
}

// Return the sum of the smallest sides for the teams 1..n, modulo MOD.
function sumOfSides(n) {
  let top = Math.floor(Math.sqrt(n));
  while (top * top > n) top--;
  while ((top + 1) * (top + 1) <= n) top++;
  const composite = new Uint8Array(top + 1);
  const primes = [];
  for (let p = 2; p <= top; p++) {
    if (composite[p]) continue;
    primes.push(p);
    for (let j = p * p; j <= top; j += p) composite[j] = 1;
  }
  let total = 0;
  // rest = n / k and h = h(k); primes from index first on may still be used
  function walk(rest, h, first) {
    total = (total + mul(h, triangle(rest))) % MOD;
    for (let i = first; i < primes.length; i++) {
      const p = primes[i];
      let left = Math.floor(rest / (p * p));
      if (left === 0) break;
      let side = p;
      for (let e = 2; left > 0; e++, left = Math.floor(left / p)) {
        if (e % 3 === 1) {
          side *= p;
          continue;
        }
        walk(left, mul(mul(h, side % MOD), (1 - p + MOD) % MOD), i + 1);
      }
    }
  }
  walk(n, 1, 0);
  return total;
}

console.log(sumOfSides(Number(require("fs").readFileSync(0, "utf8"))));
