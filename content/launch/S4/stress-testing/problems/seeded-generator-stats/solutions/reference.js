const [n, A, C, x0, lo, hi] = require("fs").readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
const M = 2147483647; // 2^31 - 1
// A * x can reach 2^62, past the 2^53 that a JS number holds exactly. Split A into 2 halves of
// 16 bits: every product below stays under 2^47, so all steps are exact.
const aHigh = Math.floor(A / 65536);
const aLow = A % 65536;
const width = hi - lo + 1;
let x = x0;
let mn = hi;
let mx = lo;
let s = 0n; // the sum can reach 10^15 in size: exact as a number, but BigInt keeps it obvious
let part = 0; // sum of up to 4096 values, flushed into the BigInt now and then (fast)
for (let i = 1; i <= n; i++) {
  x = (((aHigh * x) % M) * 65536 + aLow * x + C) % M;
  const v = lo + (x % width);
  if (v < mn) mn = v;
  if (v > mx) mx = v;
  part += v;
  if ((i & 4095) === 0) {
    s += BigInt(part);
    part = 0;
  }
}
s += BigInt(part);
process.stdout.write(`${mn} ${mx} ${s}\n`);
