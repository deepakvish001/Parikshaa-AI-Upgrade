// Seat numbers and codes reach 2^60: use BigInt, a Number is exact only up to 2^53.
const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(tok[0]), q = Number(tok[1]);
const out = [];
let p = 2;
for (let k = 0; k < q; k++) {
  const kind = tok[p], val = BigInt(tok[p + 1]);
  p += 2;
  let ans = 0n;
  // TODO: kind "pos" -> the code at seat val; kind "find" -> the seat of code val
  out.push(ans);
}
process.stdout.write(out.join("\n") + "\n");
