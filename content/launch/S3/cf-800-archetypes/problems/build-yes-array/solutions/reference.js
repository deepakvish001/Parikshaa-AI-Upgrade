// s reaches 10^18, above 2^53: s and the last amount are BigInt. n(n+1)/2 <= 5 * 10^9 is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + 2 * k]);
  const s = BigInt(data[2 + 2 * k]);
  const need = (n * (n + 1)) / 2;
  if (s < BigInt(need)) {
    out.push("-1");
  } else {
    const vals = [];
    for (let v = 1; v < n; v++) vals.push(v);
    vals.push((s - BigInt(need - n)).toString());
    out.push(vals.join(" "));
  }
}
process.stdout.write(out.join("\n") + "\n");
