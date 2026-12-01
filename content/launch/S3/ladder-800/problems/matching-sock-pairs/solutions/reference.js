const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  // A colour total is at most 2 * 10^14, below 2^53, so a Number holds it exactly.
  const cnt = new Array(101).fill(0);
  for (let i = 0; i < n; i++) {
    const c = Number(data[pos++]);
    const a = Number(data[pos++]);
    cnt[c] += a;
  }
  let pairs = 0;
  let extra = 0;
  for (let c = 1; c <= 100; c++) {
    pairs += Math.floor(cnt[c] / 2);
    extra += cnt[c] % 2;
  }
  out.push(pairs + " " + extra);
}
process.stdout.write(out.join("\n") + "\n");
