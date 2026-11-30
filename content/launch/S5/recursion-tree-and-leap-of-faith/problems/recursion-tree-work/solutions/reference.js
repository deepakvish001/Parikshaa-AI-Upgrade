const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MOD = 1000000007n;

// n goes up to 10^18 and (n % MOD)^2 up to 10^18, both above 2^53, so this uses BigInt throughout.
function treeCost(a, b, c, n) {
  // Base case: a task of size 0 costs nothing and splits no further.
  if (n === 0n) return 0n;
  // Work at this level: n^c modulo MOD.
  const r = n % MOD;
  let here = 1n;
  for (let i = 0; i < c; i++) here = (here * r) % MOD;
  // Leap of faith: all a children have the same size n / b, so one call gives the cost of each.
  const rest = treeCost(a, b, c, n / b);
  return (here + a * rest) % MOD;
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let q = 0; q < t; q++) {
  const a = BigInt(data[pos]);
  const b = BigInt(data[pos + 1]);
  const c = Number(data[pos + 2]);
  const n = BigInt(data[pos + 3]);
  pos += 4;
  out.push(String(treeCost(a, b, c, n)));
}
process.stdout.write(out.join("\n") + "\n");
