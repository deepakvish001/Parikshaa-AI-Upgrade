const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function countLeaves(n) {
  // Base case: a group of 0 or 1 students cannot split. It is one leaf.
  if (n <= 1) return 1;
  // Leap of faith: the leaves of this group are the leaves of its two parts.
  // Math.floor keeps the division an integer division.
  return countLeaves(Math.floor(n / 2)) + countLeaves(Math.floor(n / 3));
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  out.push(String(countLeaves(Number(data[1 + q]))));
}
process.stdout.write(out.join("\n") + "\n");
