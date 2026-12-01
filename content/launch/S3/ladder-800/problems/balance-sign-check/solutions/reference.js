const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const m = Number(data[pos++]);
  const r = Number(data[pos++]);
  // The balance stays below 2^53 in size (at most 2 * 10^14), so Number is exact.
  let bal = 0;
  let lucky = 0;
  for (let i = 0; i < n; i++) {
    bal += Number(data[pos++]);
    // -7 % 5 is -2 in JavaScript, so add m and take % again.
    const rem = ((bal % m) + m) % m;
    if (rem === r) lucky++;
  }
  out.push(String(lucky));
}
process.stdout.write(out.join("\n") + "\n");
