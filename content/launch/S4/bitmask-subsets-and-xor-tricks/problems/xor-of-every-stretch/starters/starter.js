const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let p = 0;
const t = data[p++];
const out = [];
for (let d = 0; d < t; d++) {
  const n = data[p++];
  const a = data.slice(p, p + n);
  p += n;
  let s1 = 0, s2 = 0;
  // TODO: s1 = XOR of the checksums of all stretches, s2 = XOR of a[i] ^ a[j] over pairs
  out.push(s1 + " " + s2);
}
process.stdout.write(out.join("\n") + "\n");
