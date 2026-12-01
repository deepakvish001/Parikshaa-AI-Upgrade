// 4n is at most 4 * 10^10, far below 2^53, so Number is exact here. Math.ceil(n / 8) is exact too:
// n / 8 is a power-of-two division, so it never rounds.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[1 + 2 * q]);
  const limit = Number(data[2 + 2 * q]) * 1048576;
  if (4 * n <= limit) out.push("INT");
  else if (n <= limit) out.push("BYTE");
  else if (Math.ceil(n / 8) <= limit) out.push("BIT");
  else out.push("NONE");
}
process.stdout.write(out.join("\n") + "\n");
