// Try all 100 values of the shorter side a; a + b = p / 2 fixes b.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const x = Number(data[pos++]);
  const p = Number(data[pos++]);
  let ans = "-1";
  if (p % 2 === 0) {
    const q = p / 2;
    for (let a = 1; a <= 100; a++) {
      const b = q - a;
      if (b < a) break;
      if (b <= 100 && a * b === x) {
        ans = a + " " + b;
        break;
      }
    }
  }
  out.push(ans);
}
process.stdout.write(out.join("\n") + "\n");
