const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function multiply(a, b) {
  // Base case: 0 thalis bring 0 rupees.
  if (b === 0) return 0;
  // Leap of faith: multiply(a, b - 1) is the money for b - 1 thalis. One more thali adds a.
  // The answer is at most 5 * 10^12, so a plain Number is exact (below 2^53).
  return a + multiply(a, b - 1);
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const a = Number(data[1 + 2 * q]), b = Number(data[2 + 2 * q]);
  out.push(String(multiply(a, b)));
}
process.stdout.write(out.join("\n") + "\n");
