// Differences reach 4 * 10^9, well below 2^53, so plain numbers stay exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const q = data[0];
let pos = 1;
const out = [];
for (let j = 0; j < q; j++) {
  const k = data[pos];
  pos += 1;
  let best = 0;
  for (let i = 0; i + 1 < k; i++) {
    const d = Math.abs(data[pos + i + 1] - data[pos + i]);
    if (d > best) best = d;
  }
  pos += k;
  out.push(String(best));
}
process.stdout.write(out.join("\n") + "\n");
