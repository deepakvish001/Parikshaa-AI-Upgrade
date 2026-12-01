const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

const ZERO = "0".charCodeAt(0);

// Build the number digit by digit: shift what we have one place left, then add the new digit.
// A JavaScript Number is exact only up to 2^53, so we use BigInt for 18 digits.
function toNumber(s) {
  let n = 0n;
  for (let i = 0; i < s.length; i++) {
    const d = s.charCodeAt(i) - ZERO;
    n = n * 10n + BigInt(d);
  }
  return n;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  const n = toNumber(data[k]);
  out.push(n + " " + (n + 1n));
}
process.stdout.write(out.join("\n") + "\n");
