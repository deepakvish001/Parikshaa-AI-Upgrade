const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function countBoxes(n) {
  // Base case: a box of 1 laddoo is not split. It is the only box.
  if (n === 1) return 1;
  // Leap of faith: countBoxes(a) = 2a - 1 and countBoxes(b) = 2b - 1 for the two halves.
  // 1 + (2a - 1) + (2b - 1) = 2(a + b) - 1 = 2n - 1. Below 2^53, so a Number is exact.
  return 2 * n - 1;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  out.push(String(countBoxes(Number(data[1 + q]))));
}
process.stdout.write(out.join("\n") + "\n");
