// The heights stay below 2^31 and each total below 2^53 (about 2 * 10^14), so plain
// numbers are exact here.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  let flat = Number(data[pos++]);
  let step = flat;
  let costFlat = 0;
  let costStep = 0;
  for (let i = 1; i < n; i++) {
    const h = Number(data[pos++]);
    flat = Math.max(h, flat);
    step = Math.max(h, step + 1);
    costFlat += flat - h;
    costStep += step - h;
  }
  out.push(`${costFlat} ${costStep}`);
}
process.stdout.write(out.join("\n") + "\n");
