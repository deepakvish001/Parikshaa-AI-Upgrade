const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries[i] = [lo, hi]. Return one count per query.
function countSpots(R, queries) {
  const top = 2 * R;
  const spf = new Int32Array(top + 1);
  for (let p = 2; p <= top; p++)
    if (!spf[p])
      for (let m = p; m <= top; m += p)
        if (!spf[m]) spf[m] = p;
  const ring = new Array(R + 1).fill(1);
  for (let z = 0; z < R; z++) {
    let a = R - z, b = R + z, ways = 4;
    while (a > 1 || b > 1) {
      let p = 0;
      if (a > 1) p = spf[a];
      if (b > 1 && (p === 0 || spf[b] < p)) p = spf[b];
      let e = 0;
      while (a > 1 && a % p === 0) { a /= p; e++; }
      while (b > 1 && b % p === 0) { b /= p; e++; }
      if (p % 4 === 1) ways *= e + 1;
      else if (p % 4 === 3 && e % 2) ways = 0;
    }
    ring[z] = ways;
  }
  const below = new Array(2 * R + 2).fill(0);
  for (let z = -R; z <= R; z++) below[z + R + 1] = below[z + R] + ring[Math.abs(z)];
  return queries.map(([lo, hi]) => below[hi + R + 1] - below[lo + R]);
}

const [R, q] = data;
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(countSpots(R, queries).join("\n"));
