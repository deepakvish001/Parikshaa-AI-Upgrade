const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], q = data[1];
// pre[k] = runs of the first k overs, that is overs 0..k-1; pre[0] = 0.
const pre = new Array(n + 1).fill(0);
for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + data[2 + i];
const out = [];
let pos = 2 + n;
for (let k = 0; k < q; k++) {
  const l = data[pos], r = data[pos + 1];
  pos += 2;
  out.push(pre[r + 1] - pre[l]);
}
process.stdout.write(out.join("\n") + "\n");
