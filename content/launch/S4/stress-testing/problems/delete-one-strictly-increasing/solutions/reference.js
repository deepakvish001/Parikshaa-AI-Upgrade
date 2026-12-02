const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
// true if the line stays strictly increasing without position skip (0-based)
function increasingWithout(skip) {
  let last = -1;
  for (let k = 0; k < n; k++) {
    if (k === skip) continue;
    if (a[k] <= last) return false;
    last = a[k];
  }
  return true;
}
let bad = -1;
for (let i = 0; i + 1 < n; i++) {
  if (a[i] >= a[i + 1]) {
    bad = i;
    break;
  }
}
let out;
if (bad === -1) out = "YES 1";
else if (increasingWithout(bad)) out = "YES " + (bad + 1);
else if (increasingWithout(bad + 1)) out = "YES " + (bad + 2);
else out = "NO";
process.stdout.write(out + "\n");
