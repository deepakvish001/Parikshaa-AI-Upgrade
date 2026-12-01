const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// nCr without big factorials: multiply first, then divide, step by step.
// C(60, 30) is bigger than 2^53, so a plain Number would lose digits: we use BigInt.
function nCr(n, r) {
  if (r > n - r) r = n - r; // C(n, r) = C(n, n - r)
  let c = 1n;
  for (let i = 0; i < r; i++) {
    c = (c * BigInt(n - i)) / BigInt(i + 1); // now c is C(n, i + 1)
  }
  return c;
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < t; k++) {
  const n = Number(data[pos]), r = Number(data[pos + 1]);
  pos += 2;
  out.push(nCr(n, r).toString());
}
process.stdout.write(out.join("\n") + "\n");
