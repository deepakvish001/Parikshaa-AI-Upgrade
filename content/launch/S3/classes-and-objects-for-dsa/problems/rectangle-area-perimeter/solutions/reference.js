// The area can reach 10^18, far above Number.MAX_SAFE_INTEGER (2^53 - 1), so the maths is done in BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const [x1, y1, x2, y2] = data.slice(1 + 4 * i, 5 + 4 * i).map(BigInt);
  const w = x2 - x1;
  const h = y2 - y1;
  out.push(`${w * h} ${2n * (w + h)}`);
}
process.stdout.write(out.join("\n") + "\n");
