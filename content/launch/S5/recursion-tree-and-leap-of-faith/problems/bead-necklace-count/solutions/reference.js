const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Number of R beads among the first p beads of N(k), for 0 <= p <= 2^k - 1.
// p can be close to 2^60, above 2^53, so p and every value from it are BigInt.
// N(k) = N(k - 1) + "G" + flip(N(k - 1)); one call per level, at most 60 deep.
function redPrefix(k, p) {
  if (k === 1) return p;
  const mid = 1n << BigInt(k - 1); // the middle bead, always G
  // Leap of faith: the first p beads all lie in the copy of N(k - 1).
  if (p < mid) return redPrefix(k - 1, p);
  // Past the middle: q mirrored beads; the R of N(k - 1) cancel, so
  // answer = q + redPrefix(k - 1, 2^k - 1 - p).
  const q = p - mid;
  const back = (1n << BigInt(k)) - 1n - p;
  return q + redPrefix(k - 1, back);
}

const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const k = Number(data[1 + 2 * i]);
  const p = BigInt(data[2 + 2 * i]);
  out.push(redPrefix(k, p).toString());
}
process.stdout.write(out.join("\n") + "\n");
