const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// n can be up to 10^18, more than 2^53, so n is a BigInt: write 10n, 0n and so on.
// Return the sum of the digits of n (as a BigInt).
function digitSum(n) {
  // TODO: your code here
  return 0n;
}

// Replace n by digitSum(n) until n has one digit, and count the rounds.
// Then push the line "<digit> <rounds>" into out.
function solve(n, out) {
  // TODO: your code here
  out.push("0 0");
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  solve(BigInt(data[k]), out);
}
process.stdout.write(out.join("\n") + "\n");
