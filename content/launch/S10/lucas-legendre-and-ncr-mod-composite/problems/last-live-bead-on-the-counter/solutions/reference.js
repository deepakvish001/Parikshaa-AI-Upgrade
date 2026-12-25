const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function power(x, e, m) {
  let r = 1 % m;
  for (x %= m; e > 0; e = Math.floor(e / 2), x = (x * x) % m) if (e % 2 === 1) r = (r * x) % m;
  return r;
}

// queries is an array of [n, k] as BigInt. Return [zeros, digit] for each.
function lastBeads(b, queries) {
  const parts = [];
  let left = b;
  for (let p = 2; left > 1; p++) {
    if (p * p > left) p = left;
    if (left % p) continue;
    let a = 0;
    let q = 1;
    while (left % p === 0) {
      left /= p;
      a++;
      q *= p;
    }
    const phi = (q / p) * (p - 1);
    const table = new Array(q).fill(1);
    for (let i = 1; i < q; i++) table[i] = (table[i - 1] * (i % p ? i : 1)) % q;
    const inverse = power(b / q, phi - 1, q);
    parts.push({ p, a, q, phi, inverse, weight: (b / q) * inverse, table, bp: BigInt(p), bq: BigInt(q) });
  }
  return queries.map(([n, k]) => {
    let zeros = 1000;
    const found = [];
    for (const part of parts) {
      const { q, a, phi, table, bp, bq } = part;
      const res = [n, k, n - k].map((start) => {
        let m = start;
        let c = 0;
        let u = 1;
        let odd = 0;
        while (m > 0n) {
          if ((m / bq) % 2n === 1n) odd ^= 1;
          u = (u * table[Number(m % bq)]) % q;
          m /= bp;
          c += Number(m);
        }
        if (odd) u = (u * table[q - 1]) % q;
        return [c, u];
      });
      // counts are huge, so take the difference from the carries instead
      let v = 0;
      let carry = 0n;
      let x = k;
      let y = n - k;
      while (x > 0n || y > 0n) {
        carry = (x % bp) + (y % bp) + carry >= bp ? 1n : 0n;
        v += Number(carry);
        x /= bp;
        y /= bp;
      }
      found.push([v, (res[0][1] * power((res[1][1] * res[2][1]) % q, phi - 1, q)) % q]);
      zeros = Math.min(zeros, Math.floor(v / a));
    }
    let total = 0;
    parts.forEach((part, i) => {
      const [v, unit] = found[i];
      let rest = (unit * power(part.p, v - part.a * zeros, part.q)) % part.q;
      rest = (rest * power(part.inverse, zeros, part.q)) % part.q;
      total = (total + rest * part.weight) % b;
    });
    return [zeros, total];
  });
}

const b = Number(data[0]);
const t = Number(data[1]);
const queries = [];
for (let i = 0; i < t; i++) queries.push([BigInt(data[2 + 2 * i]), BigInt(data[3 + 2 * i])]);
console.log(lastBeads(b, queries).map((pair) => pair.join(" ")).join("\n"));
