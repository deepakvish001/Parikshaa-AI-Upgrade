const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// A Number holds whole numbers exactly only up to 2^53, so each amount is read as a BigInt once and split
// into its low and high 32 bits; the bit counting then runs on plain 32-bit numbers.
const lo = new Uint32Array(n), hi = new Uint32Array(n);
for (let i = 0; i < n; i++) {
  const x = BigInt.asUintN(64, BigInt(data[1 + i]));   // the 64-bit two's-complement pattern
  lo[i] = Number(x & 0xffffffffn);
  hi[i] = Number(x >> 32n);
}
function single(arr) {
  let res = 0;
  for (let b = 0; b < 32; b++) {
    let cnt = 0;
    for (let i = 0; i < n; i++) cnt += (arr[i] >>> b) & 1;
    if (cnt % 3 === 1) res = (res | (1 << b)) >>> 0;
  }
  return res;
}
const ans = BigInt.asIntN(64, (BigInt(single(hi)) << 32n) | BigInt(single(lo)));
process.stdout.write(ans.toString() + "\n");
