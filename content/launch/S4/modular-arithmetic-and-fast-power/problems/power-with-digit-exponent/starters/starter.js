const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(aText, b) {
  // TODO: aText is a as a string, b is the exponent as a string of up to 10^5 digits.
  // Return a^b mod 1000000007 (with 0^0 = 1).
  return 0;
}

const q = Number(data[0]);
const out = [];
for (let i = 0; i < q; i++) out.push(String(solve(data[1 + 2 * i], data[2 + 2 * i])));
process.stdout.write(out.join("\n") + "\n");
