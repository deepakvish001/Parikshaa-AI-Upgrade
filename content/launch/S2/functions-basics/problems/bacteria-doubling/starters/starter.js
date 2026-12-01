const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return base multiplied by itself exp times, using a loop (no Math.pow, no **).
// power(b, 0) must be 1n. Answers go up to 10^18, more than Number holds exactly (2^53),
// so base and the result are BigInt (write 1n, 2n). exp is a normal Number.
function power(base, exp) {
  // TODO: your code here
  return 0n;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const s = BigInt(data[1 + 2 * k]), h = Number(data[2 + 2 * k]);
  out.push((s * power(2n, h)).toString());
}
process.stdout.write(out.join("\n") + "\n");
