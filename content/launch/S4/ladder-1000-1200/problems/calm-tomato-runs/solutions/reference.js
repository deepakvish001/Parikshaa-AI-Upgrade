const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]), k = Number(data[pos++]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  let cnt = 0, ans = 0;
  for (let j = 0; j < n - 1; j++) {
    if (a[j] >= 2 * a[j + 1]) cnt++; // night j enters
    if (j >= k && a[j - k] >= 2 * a[j - k + 1]) cnt--; // night j - k leaves
    if (j >= k - 1 && cnt === 0) ans++;
  }
  out.push(String(ans));
}
process.stdout.write(out.join("\n") + "\n");
