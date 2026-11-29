// Every value is at most 10^9, far below 2^53, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const out = [];
for (let i = 0; i < n; i++) {
  const a = Number(data[1 + 2 * i]), b = Number(data[2 + 2 * i]);
  out.push(a === b ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
