const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Start from 1 and multiply by base exactly exp times.
// Answers go up to 10^18, but a Number is exact only up to 2^53, so we use BigInt.
function power(base, exp) {
  let result = 1n;
  for (let i = 0; i < exp; i++) {
    result *= base;
  }
  return result;
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < t; k++) {
  const s = BigInt(data[pos]), h = Number(data[pos + 1]);
  pos += 2;
  out.push((s * power(2n, h)).toString());
}
process.stdout.write(out.join("\n") + "\n");
