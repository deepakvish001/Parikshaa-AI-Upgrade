// Greedy from the biggest digit; printed smallest digit first.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) {
  const s = Number(data[i]);
  if (s > 45) {
    out.push("-1");
    continue;
  }
  const digits = [];
  let rem = s;
  let d = 9;
  while (rem > 0) {
    const take = Math.min(d, rem);
    digits.push(take);
    rem -= take;
    d--;
  }
  out.push(digits.reverse().join(""));
}
process.stdout.write(out.join("\n") + "\n");
