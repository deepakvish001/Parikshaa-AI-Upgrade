const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a * b using only addition and recursion (no * operator).
function multiply(a, b) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const a = Number(data[1 + 2 * q]), b = Number(data[2 + 2 * q]);
  out.push(String(multiply(a, b)));
}
process.stdout.write(out.join("\n") + "\n");
