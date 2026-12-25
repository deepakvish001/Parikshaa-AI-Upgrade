const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function winningMoves(x, queries) {
  const V = 1000000;
  const spf = new Int32Array(V + 1);
  for (let p = 2; p <= V; p++)
    if (!spf[p])
      for (let m = p; m <= V; m += p) if (!spf[m]) spf[m] = p;
  const n = x.length;
  const xors = new Int32Array(n + 1);
  const have = [0, 1, 2, 3, 4].map(() => new Int32Array(n + 1));
  for (let i = 0; i < n; i++) {
    let v = x[i];
    let total = 0;
    for (let b = 0; b < 5; b++) have[b][i + 1] = have[b][i];
    while (v > 1) {
      const p = spf[v];
      let e = 0;
      while (v % p === 0) {
        v /= p;
        e++;
      }
      total ^= e;
      for (let b = 0; b < 5; b++) have[b][i + 1] += (e >> b) & 1;
    }
    xors[i + 1] = xors[i] ^ total;
  }
  return queries.map(([l, r]) => {
    const nim = xors[r] ^ xors[l - 1];
    if (nim === 0) return 0;
    const b = 31 - Math.clz32(nim);
    return have[b][r] - have[b][l - 1];
  });
}

const n = data[0];
const q = data[1];
const x = data.slice(2, 2 + n);
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[2 + n + 2 * k], data[3 + n + 2 * k]]);
console.log(winningMoves(x, queries).join("\n"));
