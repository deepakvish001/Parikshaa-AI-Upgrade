const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// Every value stays below 4 * 10^9, far below 2^53, so plain Numbers are exact.
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const x = Number(data[1 + 3 * i]);
  const y = Number(data[2 + 3 * i]);
  const c = Number(data[3 + 3 * i]);
  const half = Math.floor(c / 2);
  const bySpace = Math.floor((x + 2 * y + c - 1) / c);
  const byBig = Math.floor((y + half - 1) / half);
  out.push(String(Math.max(bySpace, byBig)));
}
process.stdout.write(out.join("\n") + "\n");
