// b - a reaches 4 * 10^9, far below 2^53, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) {
  const a = Number(data[2 * i - 1]);
  const b = Number(data[2 * i]);
  const d = b - a;
  let ans;
  if (d === 0) ans = 0;
  else if (d > 0) ans = d % 2 !== 0 ? 1 : 2;
  else if (d % 2 === 0) ans = -d / 2;
  else ans = 1 + (-d + 1) / 2;
  out.push(String(ans));
}
process.stdout.write(out.join("\n") + "\n");
