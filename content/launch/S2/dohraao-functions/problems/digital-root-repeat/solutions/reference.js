const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// n can be up to 10^18, more than 2^53, so we use BigInt (10n, 0n) to keep every digit exact.
function digitSum(n) {
  let total = 0n;
  while (n > 0n) {
    total += n % 10n;
    n /= 10n;
  }
  return total;
}

// Keep replacing n by its digit sum while it has two or more digits.
function solve(n, out) {
  let steps = 0;
  while (n >= 10n) {
    n = digitSum(n);
    steps++;
  }
  out.push(n.toString() + " " + steps);
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  solve(BigInt(data[k]), out);
}
process.stdout.write(out.join("\n") + "\n");
