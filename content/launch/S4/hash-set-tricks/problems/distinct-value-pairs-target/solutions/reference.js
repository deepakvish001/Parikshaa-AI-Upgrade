const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], t = data[1];
// Every number here is below 2^53 in size, so a plain Number is exact.
const seen = new Set();    // numbers read so far
const found = new Set();   // smaller number of each jodi
for (let i = 0; i < n; i++) {
  const x = data[2 + i];
  const need = t - x;
  if (seen.has(need)) found.add(Math.min(x, need));
  seen.add(x);
}
process.stdout.write(found.size + "\n");
