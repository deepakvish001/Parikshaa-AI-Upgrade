// |k| reaches 10^18, past 2^53, so k is read as a BigInt. BigInt % keeps the sign of the
// left side (like C++), so the remainder is moved into 0..m-1 by hand. pos < m <= 10^9
// is then small enough for a plain number.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const m = Number(data[1]);
const M = BigInt(m);
const out = [];
let pos = 0;
for (let i = 1; i <= n; i++) {
  const r = Number(BigInt(data[1 + i]) % M);
  pos = (((pos + r) % m) + m) % m;
  out.push(String(pos));
}
process.stdout.write(out.join("\n") + "\n");
