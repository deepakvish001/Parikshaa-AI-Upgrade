// Two prefix arrays: rain and wet days. Totals stay below 10^14 < 2^53, so Number is exact;
// the average is fixed up with exact products after Math.floor.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const n = Number(data[pos++]);
const q = Number(data[pos++]);
const pre = new Array(n + 1).fill(0);
const wet = new Int32Array(n + 1);
for (let i = 1; i <= n; i++) {
  const x = Number(data[pos++]);
  pre[i] = pre[i - 1] + x;
  wet[i] = wet[i - 1] + (x > 0 ? 1 : 0);
}
const out = [];
for (let j = 0; j < q; j++) {
  const l = Number(data[pos++]);
  const r = Number(data[pos++]);
  const total = pre[r] - pre[l - 1];
  const days = wet[r] - wet[l - 1];
  let avg = 0;
  if (days > 0) {
    avg = Math.floor(total / days);
    while (avg * days > total) avg--;
    while ((avg + 1) * days <= total) avg++;
  }
  out.push(total + " " + avg);
}
process.stdout.write(out.join("\n") + "\n");
