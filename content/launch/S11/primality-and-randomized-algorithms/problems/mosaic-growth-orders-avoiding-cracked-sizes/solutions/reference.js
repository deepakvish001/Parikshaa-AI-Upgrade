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

function common(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

// one proper divisor of a composite n
function rho(n) {
  if (!(n & 1n)) return 2n;
  for (let c = 1n; ; c++) {
    let x = 2n, y = 2n, ys = 2n, q = 1n, g = 1n;
    for (let r = 1; g === 1n; r *= 2) {
      x = y;
      for (let i = 0; i < r; i++) y = (y * y + c) % n;
      for (let k = 0; k < r && g === 1n; k += 128) {
        ys = y;
        for (let i = 0; i < 128 && i < r - k; i++) {
          y = (y * y + c) % n;
          q = (q * (x > y ? x - y : y - x)) % n;
        }
        g = common(q, n);
      }
    }
    if (g === n) {
      do {
        ys = (ys * ys + c) % n;
        g = common(x > ys ? x - ys : ys - x, n);
      } while (g === 1n);
    }
    if (g !== n) return g;
  }
}

// adds the prime factors of n, with repeats, to out
function factorInto(n, out) {
  if (n === 1n) return;
  if (isPrime(n)) {
    out.push(n);
    return;
  }
  const d = rho(n);
  factorInto(d, out);
  factorInto(n / d, out);
}

// n and the cracked sizes are BigInts.
function countGrowths(n, cracked) {
  const found = [];
  factorInto(n, found);
  const primes = [...new Set(found)];
  const exps = primes.map((p) => found.filter((x) => x === p).length);
  const stride = [];
  let total = 1;
  for (const e of exps) {
    stride.push(total);
    total *= e + 1;
  }
  const blocked = new Uint8Array(total);
  for (let size of cracked) {
    if (n % size !== 0n) continue;
    let index = 0;
    for (let i = 0; i < primes.length; i++)
      while (size % primes[i] === 0n) {
        size /= primes[i];
        index += stride[i];
      }
    blocked[index] = 1;
  }
  const ways = new Int32Array(total);
  ways[0] = blocked[0] ? 0 : 1;
  const digit = new Int32Array(primes.length);
  for (let index = 1; index < total; index++) {
    let i = 0;
    while (digit[i] === exps[i]) digit[i++] = 0;
    digit[i]++;
    if (blocked[index]) continue;
    let sum = 0;
    for (let j = 0; j < primes.length; j++) if (digit[j]) sum += ways[index - stride[j]];
    ways[index] = sum % 1000000007;
  }
  return ways[total - 1];
}

console.log(countGrowths(BigInt(data[0]), data.slice(2, 2 + Number(data[1])).map((w) => BigInt(w))));
