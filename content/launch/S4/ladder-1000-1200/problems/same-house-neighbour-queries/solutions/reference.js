const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);
const s = data[0];
const n = s.length;
const q = Number(data[1]);
// pre[i] = how many of the pairs (1, 2), ..., (i, i + 1) have the same letter. pre[0] = 0.
const pre = new Int32Array(n);
for (let i = 1; i < n; i++) pre[i] = pre[i - 1] + (s[i - 1] === s[i] ? 1 : 0);
const out = [];
let pos = 2;
for (let k = 0; k < q; k++) {
  const l = Number(data[pos]), r = Number(data[pos + 1]);
  pos += 2;
  // Pairs inside l..r have their left student in l..r - 1.
  out.push(pre[r - 1] - pre[l - 1]);
}
process.stdout.write(out.join("\n") + "\n");
