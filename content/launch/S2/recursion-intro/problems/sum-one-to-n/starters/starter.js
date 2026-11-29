const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return 1 + 2 + ... + n, using recursion (no loop).
// Base case: n === 0. Recursive case: use sumTo(n - 1).
function sumTo(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + k]);
  out.push(String(sumTo(n)));
}
process.stdout.write(out.join("\n") + "\n");
