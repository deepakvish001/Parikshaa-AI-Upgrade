const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const out = [];
for (let k = 0; k < q; k++) {
  const m = Number(data[1 + k]);
  let ones = 0;
  for (let t = m; t !== 0; t &= t - 1) ones++;
  out.push(String(1 << ones));
  const subs = [];
  let s = m;
  while (true) {
    subs.push(s);
    if (s === 0) break; // 0 is the last submask
    s = (s - 1) & m;
  }
  out.push(subs.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
