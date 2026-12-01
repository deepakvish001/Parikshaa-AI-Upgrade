const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const p = new Int32Array(n);
for (let i = 0; i < n; i++) p[i] = Number(data[1 + i]);
// The fixed shelf can only be the sorted copy. Int32Array sorts by number, not as text.
const s = Int32Array.from(p).sort();
const wrong = [];
for (let i = 0; i < n; i++) {
  if (p[i] !== s[i]) wrong.push(i + 1);
}
// 1 swap changes exactly 2 places.
let ans;
if (wrong.length === 0) ans = "0 0";
else if (wrong.length === 2) ans = wrong[0] + " " + wrong[1];
else ans = "-1";
process.stdout.write(ans + "\n");
