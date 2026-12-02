const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const t = Number(data[0]);
const out = [];
for (let tc = 1; tc <= t; tc++) {
  const n = Number(data[tc]);
  if (n === 1) {
    // 1 entry that is not 0 can never add up to 0.
    out.push("-1");
    continue;
  }
  const vals = [];
  let k = 1;
  if (n % 2 === 1) {
    // Odd n: 3 entries that cancel, then +k, -k pairs above 3.
    vals.push(1, 2, -3);
    k = 4;
  }
  while (vals.length < n) {
    vals.push(k, -k);
    k++;
  }
  out.push(vals.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
