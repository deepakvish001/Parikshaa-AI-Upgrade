const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), q = Number(data[1]);
// 1-based heights h[1..n]. Gap i lies between step i and step i + 1. pre[i] = effort of
// gaps 1..i, pre[0] = 0. Totals stay under 3 * 10^13, exact in a JavaScript number.
const h = new Array(n + 1);
for (let i = 1; i <= n; i++) h[i] = Number(data[1 + i]);
const pre = new Array(n).fill(0);
for (let i = 1; i < n; i++) pre[i] = pre[i - 1] + Math.abs(h[i + 1] - h[i]);
const out = [];
let pos = 2 + n;
for (let j = 0; j < q; j++) {
  let l = Number(data[pos]), r = Number(data[pos + 1]);
  pos += 2;
  if (l > r) [l, r] = [r, l];
  // From step l to step r we cross gaps l, l + 1, ..., r - 1.
  out.push(String(pre[r - 1] - pre[l - 1]));
}
process.stdout.write(out.join("\n") + "\n");
