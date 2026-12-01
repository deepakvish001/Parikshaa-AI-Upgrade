const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// x <= 10^12 < 2^53, so plain Numbers are exact, and so is every cube up to 10^12.
function icbrt(y) {
  let b = Math.round(Math.cbrt(y));
  while (b > 0 && b * b * b > y) b--;
  while ((b + 1) * (b + 1) * (b + 1) <= y) b++;
  return b;
}
const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) {
  const x = Number(data[i]);
  let count = 0;
  for (let a = 1; 2 * a * a * a <= x; a++) {
    const rest = x - a * a * a;
    const b = icbrt(rest);
    if (b * b * b === rest) count++;
  }
  out.push(String(count));
}
process.stdout.write(out.join("\n") + "\n");
