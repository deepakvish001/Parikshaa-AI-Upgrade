const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MOD = 1000000007;

function tribMod(n) {
  // The first three values are given: T(0) = 0, T(1) = 1, T(2) = 1.
  if (n < 3) return n === 0 ? 0 : 1;
  // Keep only the last three values: a = T(i - 3), b = T(i - 2), c = T(i - 1).
  // a + b + c < 3.1e9, far below 2^53, so a normal JS number stays exact.
  let a = 0, b = 1, c = 1;
  for (let i = 3; i <= n; i++) {
    const nxt = (a + b + c) % MOD;
    // Slide the window one place: the oldest value is no longer needed.
    a = b;
    b = c;
    c = nxt;
  }
  return c;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(String(tribMod(Number(data[1 + k]))));
}
process.stdout.write(out.join("\n") + "\n");
