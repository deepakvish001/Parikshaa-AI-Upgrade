const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const P = 1000000007;
const mul = (a, b) => (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;

// c holds the k highest allowed notes. Return the sum modulo 1000000007.
function loudestTotal(k, c) {
  c = [...c].sort((a, b) => a - b);
  const prefix = [1];
  for (const limit of c) prefix.push(mul(prefix[prefix.length - 1], limit));
  const size = k + 2;
  let factorial = 1;
  for (let i = 2; i < size; i++) factorial = mul(factorial, i);
  const inverse = new Array(size).fill(1);
  let base = factorial;
  for (let e = P - 2; e > 0; e >>= 1, base = mul(base, base)) if (e & 1) inverse[size - 1] = mul(inverse[size - 1], base);
  for (let i = size - 1; i > 0; i--) inverse[i - 1] = mul(inverse[i], i);
  const power = new Array(size).fill(1);
  const value = new Array(size).fill(0);
  const after = new Array(size).fill(1);
  let rest = 0;
  for (let e = 1; e <= k; e++) {
    for (let i = 0; i < size; i++) power[i] = mul(power[i], i);
    let running = 0;
    for (let i = 0; i <= e + 1; i++) {
      running = (running + power[i]) % P;
      value[i] = running;
    }
    const j = k - e;
    const low = j ? c[j - 1] - 1 : 0;
    const high = c[j] - 1;
    if (high <= low) continue;
    const upto = (n) => {
      const d = e + 1;
      if (n <= d) return value[n];
      after[d] = 1;
      for (let i = d; i > 0; i--) after[i - 1] = mul(after[i], n - i);
      let before = 1;
      let total = 0;
      for (let i = 0; i <= d; i++) {
        const term = mul(mul(mul(value[i], before), mul(after[i], inverse[i])), inverse[d - i]);
        total = (total + ((d - i) & 1 ? P - term : term)) % P;
        before = mul(before, (n - i + P) % P);
      }
      return total;
    };
    rest = (rest + mul(prefix[j], (upto(high) - upto(low) + P) % P)) % P;
  }
  return (mul(c[k - 1], prefix[k]) - rest + P) % P;
}

console.log(String(loudestTotal(data[0], data.slice(1))));
