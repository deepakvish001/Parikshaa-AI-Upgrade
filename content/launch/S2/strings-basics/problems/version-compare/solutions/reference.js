const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Walk both versions part by part. A version that has run out gives 0 for every missing part.
// Returns 1 if a is newer, -1 if b is newer, 0 if they are the same version.
// Parts have at most 9 digits, so a JavaScript number holds them exactly.
function compareVersions(a, b) {
  const n = a.length, m = b.length;
  let i = 0, j = 0;
  while (i < n || j < m) {
    let x = 0;
    while (i < n && a[i] !== ".") { x = x * 10 + (a.charCodeAt(i) - 48); i++; }
    let y = 0;
    while (j < m && b[j] !== ".") { y = y * 10 + (b.charCodeAt(j) - 48); j++; }
    if (x !== y) return x > y ? 1 : -1;
    i++;
    j++;
  }
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const c = compareVersions(data[1 + 2 * k], data[2 + 2 * k]);
  out.push(c > 0 ? "FIRST" : c < 0 ? "SECOND" : "SAME");
}
process.stdout.write(out.join("\n") + "\n");
