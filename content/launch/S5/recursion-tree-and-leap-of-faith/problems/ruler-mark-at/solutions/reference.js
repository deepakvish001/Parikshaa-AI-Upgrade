const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// p can be close to 2^60, past the 2^53 where a Number stops being exact, so p is a BigInt.
function markAt(k, p) {
  // R(k) = R(k - 1), k, R(k - 1). Its middle is at position 2^(k - 1).
  const middle = 1n << BigInt(k - 1);
  // Base case: p is the middle mark. For k = 1 the only position is the middle.
  if (p === middle) return k;
  // Leap of faith: markAt(k - 1, ...) is right for the smaller ruler.
  if (p < middle) return markAt(k - 1, p);
  return markAt(k - 1, p - middle);
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const k = Number(data[1 + 2 * q]);
  const p = BigInt(data[2 + 2 * q]);
  out.push(String(markAt(k, p)));
}
process.stdout.write(out.join("\n") + "\n");
