const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the sum of the digits s[i], s[i+1], ..., s[s.length - 1], using recursion (no loop).
// Base case: i === s.length, nothing left. One character to its digit: s.charCodeAt(i) - 48.
function digitSum(s, i) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(String(digitSum(data[1 + k], 0)));
}
process.stdout.write(out.join("\n") + "\n");
