const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Count the 5s in n!: n / 5 + n / 25 + n / 125 + ...
// n goes up to 10^18, past 2^53, so we use BigInt (the n suffix).
function trailingZeros(n) {
  let count = 0n;
  let m = n;
  while (m >= 5n) {
    m /= 5n;
    count += m;
  }
  return count;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(trailingZeros(BigInt(data[1 + k])).toString());
}
process.stdout.write(out.join("\n") + "\n");
