const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// The total is at most about 5 * 10^9 and d at most 10^10: far below 2^53.
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const n = Number(data[1 + 2 * i]);
  const d = Number(data[2 + 2 * i]);
  const total = (n * (n + 1)) / 2;
  if (d > total || (total + d) % 2 !== 0) {
    out.push("-1");
    continue;
  }
  let rest = (total + d) / 2;
  const left = [];
  for (let w = n; w >= 1; w--) {
    if (w <= rest) {
      left.push(w);
      rest -= w;
    }
  }
  out.push(String(left.length));
  out.push(left.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
