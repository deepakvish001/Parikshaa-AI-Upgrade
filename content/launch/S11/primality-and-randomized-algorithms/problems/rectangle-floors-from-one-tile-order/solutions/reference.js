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

const primes = [];
const composite = new Uint8Array(1000001);
for (let p = 2; p <= 1000000; p++) {
  if (composite[p]) continue;
  primes.push(p);
  for (let m = p * p; m <= 1000000; m += p) composite[m] = 1;
}

function squareRoot(n) {
  let r = BigInt(Math.floor(Math.sqrt(Number(n))));
  while (r * r > n) r--;
  while ((r + 1n) * (r + 1n) <= n) r++;
  return r;
}

// order is a BigInt. Return [number of shapes, number of unbroken shapes].
function floorShapes(order) {
  let n = order;
  let divisors = 1, kinds = 0;
  const E9 = 1000000000n;
  let hi = Number(n / E9), lo = Number(n % E9);
  let limit = Math.cbrt(Number(n)) + 2;
  for (const p of primes) {
    if (p > limit) break;
    if (((hi % p) * (1000000000 % p) + lo) % p !== 0) continue;
    const big = BigInt(p);
    let e = 0;
    while (n % big === 0n) {
      n /= big;
      e++;
    }
    divisors *= e + 1;
    kinds++;
    hi = Number(n / E9);
    lo = Number(n % E9);
    limit = Math.cbrt(Number(n)) + 2;
  }
  if (n > 1n) {
    const r = squareRoot(n);
    if (isPrime(n)) {
      divisors *= 2;
      kinds++;
    } else if (r * r === n) {
      divisors *= 3;
      kinds++;
    } else {
      divisors *= 4;
      kinds += 2;
    }
  }
  return [Math.floor((divisors + 1) / 2), 2 ** Math.max(kinds - 1, 0)];
}

console.log(data.slice(1).map((w) => floorShapes(BigInt(w)).join(" ")).join("\n"));
