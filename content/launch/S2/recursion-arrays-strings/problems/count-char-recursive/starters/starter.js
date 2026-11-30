const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many times c appears in s[i ..], using recursion (no loop).
// Base case: i == n, the count is 0. Recursive case: (s[i] === c ? 1 : 0) + countFrom(s, i + 1, c).
function countFrom(s, i, c) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const w = data[1 + 2 * k];
  const c = data[2 + 2 * k];
  out.push(String(countFrom(w, 0, c)));
}
process.stdout.write(out.join("\n") + "\n");
