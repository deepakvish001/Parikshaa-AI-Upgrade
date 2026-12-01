const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const xs = new Array(q);
let m = 1;
for (let i = 0; i < q; i++) {
  xs[i] = Number(data[1 + i]);
  if (xs[i] > m) m = xs[i];
}
// spf[v] = the smallest prime factor of v. It starts as v itself, which is right for primes.
const spf = new Int32Array(m + 1);
for (let v = 0; v <= m; v++) spf[v] = v;
for (let p = 2; p * p <= m; p++) {
  if (spf[p] === p) {
    for (let j = p * p; j <= m; j += p) {
      if (spf[j] === j) spf[j] = p;
    }
  }
}
const out = new Array(q);
for (let i = 0; i < q; i++) {
  let x = xs[i];
  if (x === 1) {
    out[i] = "1";
    continue;
  }
  const parts = [];
  while (x > 1) {
    const p = spf[x];
    let e = 0;
    while (x % p === 0) {
      x /= p;
      e++;
    }
    parts.push(p + "^" + e);
  }
  out[i] = parts.join(" ");
}
process.stdout.write(out.join("\n") + "\n");
