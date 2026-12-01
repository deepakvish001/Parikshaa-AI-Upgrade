// Values reach 10^9 and x reaches 2 * 10^9: far below 2^53, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const x = Number(data[pos++]);
  const start = pos;
  pos += n; // consume the whole test before stopping early
  const seen = new Map();
  let ans = "-1";
  for (let j = 1; j <= n; j++) {
    const v = Number(data[start + j - 1]);
    const need = x - v;
    if (seen.has(need)) {
      ans = `${seen.get(need)} ${j}`;
      break;
    }
    if (!seen.has(v)) seen.set(v, j);
  }
  out.push(ans);
}
process.stdout.write(out.join("\n") + "\n");
