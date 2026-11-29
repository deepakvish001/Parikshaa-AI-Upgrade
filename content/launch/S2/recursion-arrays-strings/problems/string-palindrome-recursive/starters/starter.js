const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if s[i .. j] reads the same both ways, using recursion (no loop, no reversed copy).
// Base case: i >= j. Recursive case: if s[i] !== s[j] the answer is false, else check isPal(s, i + 1, j - 1).
function isPal(s, i, j) {
  // TODO: your code here
  return false;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const w = data[1 + k];
  out.push(isPal(w, 0, w.length - 1) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
