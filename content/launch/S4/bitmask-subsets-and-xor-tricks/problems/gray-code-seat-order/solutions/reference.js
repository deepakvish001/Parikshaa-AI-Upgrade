// Seat numbers and codes reach 2^60, past the 2^53 that a Number holds exactly, so use BigInt.
const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(tok[0]), q = Number(tok[1]);
const out = [];
let p = 2;
for (let k = 0; k < q; k++) {
  const kind = tok[p], val = BigInt(tok[p + 1]);
  p += 2;
  if (kind === "pos") {
    out.push(val ^ (val >> 1n));
  } else {
    let x = val, ans = 0n;
    while (x) {
      ans ^= x;
      x >>= 1n;
    }
    out.push(ans);
  }
}
process.stdout.write(out.join("\n") + "\n");
