const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let digits = []; // the digits written so far for the current number

// n can be up to 10^18, above 2^53, so it is a BigInt (use 10n).
// Push the digits of n to digits, last digit first, as text (keep every zero).
// Use recursion (no loop). Base case: n < 10n. Recursive case: last digit, then n / 10n.
function writeReversed(n) {
  // TODO: your code here
  return;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = BigInt(data[1 + k]);
  digits = [];
  writeReversed(n);
  out.push(digits.join(""));
}
process.stdout.write(out.join("\n") + "\n");
