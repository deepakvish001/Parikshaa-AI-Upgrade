// Values fit in a plain number, but a product can reach 10^18, far above 2^53: multiply as BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const x0 = Number(data[1]);
const x1 = Number(data[2]);
let hi1 = Math.max(x0, x1), hi2 = Math.min(x0, x1);
let lo1 = hi2, lo2 = hi1;
for (let i = 2; i < n; i++) {
  const x = Number(data[1 + i]);
  if (x > hi1) { hi2 = hi1; hi1 = x; } else if (x > hi2) hi2 = x;
  if (x < lo1) { lo2 = lo1; lo1 = x; } else if (x < lo2) lo2 = x;
}
const p = BigInt(hi1) * BigInt(hi2);
const q = BigInt(lo1) * BigInt(lo2);
process.stdout.write((p > q ? p : q).toString() + "\n");
