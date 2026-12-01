// a * b reaches 4 * 10^18, far past 2^53, so a Number product would be rounded.
// BigInt keeps every product and L exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const L = BigInt(data[1]);
const out = [];
let yes = 0;
for (let i = 1; i <= n; i++) {
  const p = BigInt(data[2 * i]) * BigInt(data[2 * i + 1]);
  if (p <= L) {
    yes++;
    out.push("YES");
  } else {
    out.push("NO");
  }
}
out.push(String(yes));
process.stdout.write(out.join("\n") + "\n");
