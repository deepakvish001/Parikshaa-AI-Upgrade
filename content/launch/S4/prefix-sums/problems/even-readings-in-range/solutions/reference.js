const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], q = data[1];
// pre[i] = how many of the readings 1..i are even. In JavaScript, -7 % 2 is -1, so test "=== 0".
const pre = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) pre[i] = pre[i - 1] + (data[1 + i] % 2 === 0 ? 1 : 0);
const out = [];
let pos = 2 + n;
for (let k = 0; k < q; k++) {
  const l = data[pos], r = data[pos + 1];
  pos += 2;
  out.push(pre[r] - pre[l - 1]);
}
process.stdout.write(out.join("\n") + "\n");
