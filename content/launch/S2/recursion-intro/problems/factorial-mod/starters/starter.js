const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MOD = 1000000007;

// Return n! % MOD, using recursion (no loop). Take % after every multiply.
// Base case: 0! = 1! = 1. Recursive case: use factMod(n - 1).
function factMod(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + k]);
  out.push(String(factMod(n)));
}
process.stdout.write(out.join("\n") + "\n");
