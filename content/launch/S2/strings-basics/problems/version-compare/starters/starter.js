const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return 1 if version a is newer, -1 if version b is newer, 0 if they are the same.
// Compare part by part as numbers; a missing part counts as 0.
function compareVersions(a, b) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const c = compareVersions(data[1 + 2 * k], data[2 + 2 * k]);
  out.push(c > 0 ? "FIRST" : c < 0 ? "SECOND" : "SAME");
}
process.stdout.write(out.join("\n") + "\n");
