const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const out = [];
for (let t = 1; t <= q; t++) {
  const x = Number(data[t]);
  // JavaScript bit operators work on 32 bits, which is exactly our width. Use >>> (it fills with 0),
  // and >>> 0 at the end to read the result as unsigned instead of a negative int.
  const y = (((x & 0xaaaaaaaa) >>> 1) | ((x & 0x55555555) << 1)) >>> 0;
  out.push(String(y));
}
process.stdout.write(out.join("\n") + "\n");
