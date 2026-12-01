const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Bulb i (worth 2^i) flips once every 2^i steps, so counting from 0 to n it flips n / 2^i times.
// The numbers pass 2^53, so we use BigInt.
function flipsFromZero(n) {
  let total = 0n;
  let step = 1n;
  while (step <= n) {
    total += n / step;
    step *= 2n;
  }
  return total;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const a = BigInt(data[1 + 2 * q]), b = BigInt(data[2 + 2 * q]);
  out.push((flipsFromZero(b) - flipsFromZero(a)).toString());
}
process.stdout.write(out.join("\n") + "\n");
