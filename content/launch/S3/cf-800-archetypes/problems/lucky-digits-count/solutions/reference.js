// Good numbers length by length. Every value stays below 10^10 < 2^53, so Number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const a = Number(data[pos++]);
  const b = Number(data[pos++]);
  let count = 0;
  let level = [0];
  while (level.length > 0) {
    const nxt = [];
    for (const x of level) {
      for (const d of [a, b]) {
        const y = 10 * x + d;
        if (y <= n) {
          count++;
          nxt.push(y);
        }
      }
    }
    level = nxt;
  }
  out.push(String(count));
}
process.stdout.write(out.join("\n") + "\n");
