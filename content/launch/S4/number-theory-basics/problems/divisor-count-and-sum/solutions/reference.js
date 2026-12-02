const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const xs = new Array(q);
let m = 1;
for (let i = 0; i < q; i++) {
  xs[i] = Number(data[1 + i]);
  if (xs[i] > m) m = xs[i];
}
// cnt[k] = how many divisors k has, sig[k] = their sum. Every d divides exactly d, 2d, 3d, ...
const cnt = new Int32Array(m + 1);
const sig = new Int32Array(m + 1);
for (let d = 1; d <= m; d++) {
  for (let k = d; k <= m; k += d) {
    cnt[k]++;
    sig[k] += d;
  }
}
const out = new Array(q);
for (let i = 0; i < q; i++) out[i] = cnt[xs[i]] + " " + sig[xs[i]];
process.stdout.write(out.join("\n") + "\n");
