const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return k copies of w with one "-" between two copies, and no "-" at the start or the end.
// Example: repeatPattern("chai", 3) gives "chai-chai-chai".
function repeatPattern(w, k) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  out.push(repeatPattern(data[1 + 2 * q], Number(data[2 + 2 * q])));
}
process.stdout.write(out.join("\n") + "\n");
