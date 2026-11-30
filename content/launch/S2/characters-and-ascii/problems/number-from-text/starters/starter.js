const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

const ZERO = "0".charCodeAt(0);

// Return the number written in s (up to 18 digits, maybe with leading zeros) as a BigInt.
// A JavaScript Number is exact only up to 2^53, so use BigInt: n * 10n + BigInt(d). Do not call BigInt(s).
function toNumber(s) {
  let n = 0n;
  // TODO: your code here
  return n;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  const n = toNumber(data[k]);
  out.push(n + " " + (n + 1n));
}
process.stdout.write(out.join("\n") + "\n");
