const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MOD = 1000000007;

function factMod(n) {
  // Base case: 0! = 1! = 1.
  if (n <= 1) return 1;
  // Leap of faith: factMod(n - 1) is (n - 1)! mod MOD. Multiply by n, then take % again.
  // n * rest < 5.1e12, below 2^53, so a normal JS number stays exact.
  const rest = factMod(n - 1);
  return (n * rest) % MOD;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + k]);
  out.push(String(factMod(n)));
}
process.stdout.write(out.join("\n") + "\n");
