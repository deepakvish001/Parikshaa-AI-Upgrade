const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// queries[t] = [n, A, B] as BigInt. Return the sums modulo p.
function rangeChoices(p, queries) {
  const ch = [];
  const up = [];
  for (let a = 0; a < p; a++) {
    ch.push(new Int32Array(p));
    up.push(new Int32Array(p));
    ch[a][0] = 1;
    for (let b = 1; b <= a; b++) ch[a][b] = (ch[a - 1][b - 1] + ch[a - 1][b]) % p;
    let running = 0;
    for (let b = 0; b < p; b++) {
      running = (running + ch[a][b]) % p;
      up[a][b] = running;
    }
  }
  const bp = BigInt(p);
  const prefix = (n, k) => {
    if (k < 0n) return 0;
    const digits = [];
    while (n > 0n) {
      digits.push([Number(n % bp), Number(k % bp)]);
      n /= bp;
      k /= bp;
    }
    let total = 1;
    let term = 1;
    for (let i = digits.length - 1; i >= 0; i--) {
      const [a, b] = digits[i];
      total = (((total - term + p) % p) * up[a][p - 1] + term * up[a][b]) % p;
      term = (term * ch[a][b]) % p;
    }
    return total;
  };
  return queries.map(([n, low, high]) => (prefix(n, high) - prefix(n, low - 1n) + p) % p);
}

const p = Number(data[0]);
const queries = [];
for (let t = 0; t < Number(data[1]); t++) queries.push(data.slice(2 + 3 * t, 5 + 3 * t).map((x) => BigInt(x)));
console.log(rangeChoices(p, queries).join("\n"));
