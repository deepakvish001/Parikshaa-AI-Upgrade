// Every value stays below 2 * 10^9, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let c = 0; c < t; c++) {
  const x = Number(data[1 + 2 * c]);
  const k = Number(data[2 + 2 * c]);
  let q = Math.floor(x / k);
  if ((x - q * k) % 2 === 1) q--;
  const rest = x - q * k;
  if (q < 0 || rest % 2 === 1) out.push("-1");
  else out.push(String(q + rest / 2));
}
process.stdout.write(out.join("\n") + "\n");
