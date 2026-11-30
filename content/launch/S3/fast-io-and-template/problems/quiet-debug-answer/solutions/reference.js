// The balance stays within 10^13 in size, below 2^53, so plain numbers add up exactly.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const out = [];
let bal = 0;
let best = 0;
let bestDay = 0;
for (let i = 1; i <= n; i++) {
  bal += data[i];
  out.push(String(bal));
  if (bestDay === 0 || bal > best) {
    best = bal;
    bestDay = i;
  }
}
out.push(`${best} ${bestDay}`);
process.stdout.write(out.join("\n") + "\n");
