const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Returns [work(m), work(m + 1)] as BigInt: n goes up to 10^17 and the answer to about 5.66 * 10^18,
// far above 2^53, so a Number would lose digits. Depth is about log2(m) <= 57.
function workPair(m) {
  if (m === 1n) return [0n, 2n];
  const h = m / 2n; // BigInt division rounds down for positive numbers
  // Leap of faith: workPair(h) already gives work(h) and work(h + 1).
  const [a, b] = workPair(h);
  if (m % 2n === 0n) {
    // m = 2h splits into h + h; m + 1 = 2h + 1 splits into h + (h + 1).
    return [m + 2n * a, m + 1n + a + b];
  }
  // m = 2h + 1 splits into h + (h + 1); m + 1 = 2h + 2 splits into (h + 1) + (h + 1).
  return [m + a + b, m + 1n + 2n * b];
}

function mergeWork(n) {
  return workPair(n)[0];
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  out.push(mergeWork(BigInt(data[1 + q])).toString());
}
process.stdout.write(out.join("\n") + "\n");
