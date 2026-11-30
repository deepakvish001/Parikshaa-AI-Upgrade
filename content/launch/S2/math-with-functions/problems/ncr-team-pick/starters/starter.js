const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return C(n, r): the number of ways to pick r players out of n.
// Tip: do not compute big factorials. Build it step by step: c = c * (n - i) / (i + 1).
// C(60, 30) is bigger than 2^53, so keep c as a BigInt (1n, BigInt(n - i), ...).
function nCr(n, r) {
  // TODO: your code here
  return 0n;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + 2 * k]), r = Number(data[2 + 2 * k]);
  out.push(nCr(n, r).toString());
}
process.stdout.write(out.join("\n") + "\n");
