const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops holds [1, g, v] and [2, r]. Return the answers of the type 2 operations.
function rackTotals(n, ops) {
  const MOD = 1000000007;
  const times = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
  const primes = [];
  let rest = n;
  for (let d = 2; d * d <= rest; d++) {
    if (rest % d !== 0) continue;
    primes.push(d);
    while (rest % d === 0) rest /= d;
  }
  if (rest > 1) primes.push(rest);
  let divisors = [1];
  for (const p of primes) {
    let layer = divisors;
    while (layer.length) {
      layer = layer.map((x) => x * p).filter((x) => n % x === 0);
      divisors = divisors.concat(layer);
    }
  }
  const place = new Map(divisors.map((h, i) => [h, i]));
  const weight = new Int32Array(divisors.length);
  const answers = [];
  for (const [type, x, v] of ops) {
    if (type === 1) {
      let terms = [[x, v]];
      for (const p of primes) {
        if ((n / x) % p !== 0) continue;
        terms = terms.concat(terms.map(([h, w]) => [h * p, -w]));
      }
      for (const [h, w] of terms) {
        const at = place.get(h);
        weight[at] = (weight[at] + w + MOD) % MOD;
      }
    } else {
      let total = 0;
      for (let i = 0; i < divisors.length; i++)
        if (weight[i] !== 0) total = (total + times(Math.floor(x / divisors[i]) % MOD, weight[i])) % MOD;
      answers.push(total);
    }
  }
  return answers;
}

const ops = [];
for (let t = 0, i = 2; t < data[1]; t++) {
  const size = data[i] === 1 ? 3 : 2;
  ops.push(data.slice(i, i + size));
  i += size;
}
console.log(rackTotals(data[0], ops).join("\n"));
