// The total is at most 10^14, below 2^53, so plain numbers are exact here.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
let total = 0;
for (let i = 0; i < t; i++) {
  const n = Number(data[1 + i]);
  total += n * n;
}
process.stdout.write(total + "\n" + (total <= 1e8 ? "YES" : "NO") + "\n");
