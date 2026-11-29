const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function stepsToOne(n) {
  // Base case: n is already 1, so no more steps are needed.
  if (n === 1) return 0;
  // One step of the rule. Values stay below 2^53, so a Number is exact.
  const nxt = n % 2 === 0 ? n / 2 : 3 * n + 1;
  // Leap of faith: stepsToOne(nxt) counts the steps from nxt. This step adds 1.
  return 1 + stepsToOne(nxt);
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  out.push(String(stepsToOne(Number(data[1 + q]))));
}
process.stdout.write(out.join("\n") + "\n");
