const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let p = 0;
const t = data[p++];
const out = [];
for (let d = 0; d < t; d++) {
  const n = data[p++];
  let s1 = 0, allx = 0;
  for (let i = 1; i <= n; i++) {
    const v = data[p++];
    // i * (n - i + 1) is below 2^53, so the parity test is exact; codes are below 2^30.
    if ((i * (n - i + 1)) % 2 === 1) s1 ^= v;
    allx ^= v;
  }
  const s2 = (n - 1) % 2 === 1 ? allx : 0;
  out.push(s1 + " " + s2);
}
process.stdout.write(out.join("\n") + "\n");
