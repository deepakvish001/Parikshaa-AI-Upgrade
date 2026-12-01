const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function totalMoves(n, c, k) {
  // The first shelf has c slots. If n tumblers fit, nobody is ever moved.
  if (n <= c) return 0n;
  // A shelf change happens for every capacity c, c + k, c + 2k, ... that is at most n - 1.
  const m = (n - 1n - c) / k + 1n;
  // Moves: c + (c + k) + ... + (c + (m - 1)k). The answer can pass 2^53, so we use BigInt.
  return m * c + (k * m * (m - 1n)) / 2n;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = BigInt(data[1 + 3 * q]), c = BigInt(data[2 + 3 * q]), k = BigInt(data[3 + 3 * q]);
  out.push(totalMoves(n, c, k).toString());
}
process.stdout.write(out.join("\n") + "\n");
