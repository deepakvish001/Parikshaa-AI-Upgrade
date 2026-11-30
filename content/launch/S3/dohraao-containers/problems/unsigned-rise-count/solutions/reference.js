// Array lengths in JavaScript are ordinary numbers, so a.length - 1 is -1 for an empty array.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const out = [];
let p = 1;
for (let j = 0; j < q; j++) {
  const k = Number(data[p++]);
  let rises = 0;
  for (let i = 0; i + 1 < k; i++) {
    if (Number(data[p + i]) < Number(data[p + i + 1])) rises++;
  }
  p += k;
  out.push(String(rises));
}
process.stdout.write(out.join("\n") + "\n");
