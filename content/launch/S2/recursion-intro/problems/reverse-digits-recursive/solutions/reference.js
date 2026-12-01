const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let digits = []; // the digits written so far for the current number

// n can be up to 10^18, above 2^53, so we use BigInt (10n, ...).
function writeReversed(n) {
  // Base case: one digit left. Write it, and the number is done.
  if (n < 10n) {
    digits.push(n.toString());
    return;
  }
  // Write the last digit first, then trust writeReversed(n / 10n) for the rest.
  digits.push((n % 10n).toString());
  writeReversed(n / 10n);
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
