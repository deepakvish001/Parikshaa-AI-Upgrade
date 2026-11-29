const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// n can be up to 10^18, above 2^53, so we use BigInt (10n, ...). The count is a normal number.
function digitCount(n) {
  // Base case: a number below 10 (0 included) has exactly one digit.
  if (n < 10n) return 1;
  // Leap of faith: digitCount(n / 10n) counts all digits but the last one.
  const rest = digitCount(n / 10n);
  return rest + 1;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = BigInt(data[1 + k]);
  out.push(String(digitCount(n)));
}
process.stdout.write(out.join("\n") + "\n");
