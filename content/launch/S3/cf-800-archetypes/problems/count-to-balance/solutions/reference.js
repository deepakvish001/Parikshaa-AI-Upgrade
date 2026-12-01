// Count the R caps; the answer is |r - g| / 2, or -1 when n is odd.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const s = data[pos++];
  let r = 0;
  for (let i = 0; i < n; i++) if (s.charCodeAt(i) === 82) r++;
  const g = n - r;
  out.push(n % 2 === 1 ? "-1" : String(Math.abs(r - g) / 2));
}
process.stdout.write(out.join("\n") + "\n");
