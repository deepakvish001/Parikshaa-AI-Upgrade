const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// n and the product (up to 9^18) can be above 2^53, so we use BigInt (10n, ...).
function digitProduct(n) {
  // Base case: a one-digit number is its own product.
  if (n < 10n) return n;
  // Leap of faith: digitProduct(n / 10n) multiplies all digits but the last one.
  const rest = digitProduct(n / 10n);
  return (n % 10n) * rest;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = BigInt(data[1 + k]);
  out.push(digitProduct(n).toString());
}
process.stdout.write(out.join("\n") + "\n");
