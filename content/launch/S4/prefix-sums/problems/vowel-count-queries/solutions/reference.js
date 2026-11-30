const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]), q = Number(data[1]);
const s = data[2];
// pre[i] = number of vowels among the first i letters. pre[0] = 0: no letters yet.
const pre = new Int32Array(n + 1);
for (let i = 1; i <= n; i++) {
  const c = s[i - 1]; // the string is 0-based, so letter number i is s[i - 1]
  pre[i] = pre[i - 1] + ("aeiou".includes(c) ? 1 : 0);
}
const out = [];
for (let k = 0, pos = 3; k < q; k++, pos += 2) {
  const l = Number(data[pos]), r = Number(data[pos + 1]);
  out.push(pre[r] - pre[l - 1]);
}
process.stdout.write(out.join("\n") + "\n");
