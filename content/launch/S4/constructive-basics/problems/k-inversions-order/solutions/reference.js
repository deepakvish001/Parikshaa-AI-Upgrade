const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
// k is at most 10^10 and n(n-1)/2 at most about 5 * 10^9: both are far below 2^53, so Number is exact.
const out = [];
for (let c = 0; c < t; c++) {
  const n = data[pos++], k = data[pos++];
  if (k > (n * (n - 1)) / 2) {
    out.push("-1");
    continue;
  }
  const line = [];
  let m = n, rest = k;
  while (m > 0 && rest >= m - 1) {
    rest -= m - 1;
    line.push(m);
    m--;
  }
  if (m > 0) {
    line.push(rest + 1);
    for (let v = 1; v <= m; v++) if (v !== rest + 1) line.push(v);
  }
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
