const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many steps the rule (even: n / 2, odd: 3n + 1) takes to reach 1, using recursion.
function stepsToOne(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  out.push(String(stepsToOne(Number(data[1 + q]))));
}
process.stdout.write(out.join("\n") + "\n");
