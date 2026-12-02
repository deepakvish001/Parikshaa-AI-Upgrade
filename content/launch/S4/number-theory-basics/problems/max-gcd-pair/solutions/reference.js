const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const a = new Int32Array(n);
let M = 1;
for (let i = 0; i < n; i++) {
  a[i] = Number(data[1 + i]);
  if (a[i] > M) M = a[i];
}
// cnt[v] = how many lengths equal v; the largest d with 2 multiples is the answer.
const cnt = new Int32Array(M + 1);
for (let i = 0; i < n; i++) cnt[a[i]]++;
let best = 1;
for (let d = M; d >= 1; d--) {
  let multiples = 0;
  for (let m = d; m <= M && multiples < 2; m += d) multiples += cnt[m];
  if (multiples >= 2) {
    best = d;
    break;
  }
}
let i1 = -1, i2 = -1;
for (let i = 0; i < n && i2 < 0; i++) {
  if (a[i] % best !== 0) continue;
  if (i1 < 0) i1 = i;
  else i2 = i;
}
process.stdout.write(`${best} ${i1 + 1} ${i2 + 1}\n`);
