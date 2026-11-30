// The largest total is 2 * 10^14, below 2^53, so plain numbers add up exactly.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const q = data[1];
const a = new Float64Array(n + 1);
const pre = new Float64Array(n + 1);
for (let i = 1; i <= n; i++) {
  a[i] = data[1 + i];
  pre[i] = pre[i - 1] + a[i];
}
const out = [];
let pos = 2 + n;
for (let j = 0; j < q; j++) {
  if (data[pos] === 1) {
    out.push(String(a[data[pos + 1]]));
    pos += 2;
  } else {
    out.push(String(pre[data[pos + 2]] - pre[data[pos + 1] - 1]));
    pos += 3;
  }
}
process.stdout.write(out.join("\n") + "\n");
