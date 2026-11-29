const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;

// Return n with its digits in the opposite order, for example 1230 -> 321.
function reverseNumber(n) {
  // TODO: your code here
  return 0;
}

// Return true if n reads the same both ways. Tip: use reverseNumber.
function isMirror(n) {
  // TODO: your code here
  return false;
}

// One test case: read one pass number, print YES or NO.
function solve(out) {
  const n = Number(data[pos++]);
  out.push(isMirror(n) ? "YES" : "NO");
}

const t = Number(data[pos++]);
const out = [];
for (let k = 0; k < t; k++) {
  solve(out);
}
process.stdout.write(out.join("\n") + "\n");
