const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// queries[i] is [b, c, K] as BigInt values. Return the sums modulo 1000000007.
function firstTotals(queries) {
  const mod = 1000000007n;
  return queries.map(([b, c, k]) => {
    const m = c + 1n;
    const numbers = k + 1n;
    let worth = 1n;
    let total = 0n;
    for (let p = 1n; p <= k; p *= m) {
      const full = numbers / (p * m);
      const rem = numbers % (p * m);
      const q = rem / p;
      const digits = full * p * ((m * (m - 1n)) / 2n) + p * ((q * (q - 1n)) / 2n) + (rem % p) * q;
      total = (total + (digits % mod) * worth) % mod;
      worth = (worth * b) % mod;
    }
    return total;
  });
}

const queries = [];
for (let i = 0; i < Number(data[0]); i++) queries.push(data.slice(1 + 3 * i, 4 + 3 * i).map(BigInt));
console.log(firstTotals(queries).join("\n"));
