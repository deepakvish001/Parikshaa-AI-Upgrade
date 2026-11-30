const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]), q = Number(data[1]);
// A total can reach 10^14, which a JavaScript number holds exactly (it is below 2^53).
const pre = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) pre[i] = pre[i - 1] + Number(data[1 + i]);
const out = [];
let pos = 2 + n;
for (let k = 0; k < q; k++) {
  const l = Number(data[pos]), r = Number(data[pos + 1]);
  pos += 2;
  out.push(pre[r] - pre[l - 1]);
}
process.stdout.write(out.join("\n") + "\n");
