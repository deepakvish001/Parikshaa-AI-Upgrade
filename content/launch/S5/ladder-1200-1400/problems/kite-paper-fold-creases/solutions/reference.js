const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Positions go up to 2^60 - 1, beyond 2^53, so they are BigInt values (a Number would round them).
// Returns [crease at position p, number of V creases among the first p]. Depth <= n <= 60.
function crease(n, p) {
  if (n === 1) return ["V", 1n];
  const mid = 1n << BigInt(n - 1);
  if (p < mid) return crease(n - 1, p);
  if (p === mid) return ["V", (1n << BigInt(n - 2)) + 1n];
  const q = (1n << BigInt(n)) - p; // p mirrors q in the left half
  const [c, sub] = crease(n - 1, q);
  const pre = sub - (c === "V" ? 1n : 0n);
  const r = p - mid;
  return [c === "V" ? "M" : "V", 1n + r + pre];
}

const q = Number(data[0]);
const out = [];
for (let i = 0; i < q; i++) {
  const n = Number(data[1 + 2 * i]);
  const p = BigInt(data[2 + 2 * i]);
  const [letter, cnt] = crease(n, p);
  out.push(letter + " " + cnt.toString());
}
process.stdout.write(out.join("\n") + "\n");
