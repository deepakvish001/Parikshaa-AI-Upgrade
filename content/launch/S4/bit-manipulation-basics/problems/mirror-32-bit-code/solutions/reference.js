const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const out = [];
for (let t = 1; t <= q; t++) {
  let y = Number(data[t]);
  // JavaScript bit operators work on 32 bits. >>> fills with 0, and >>> 0 at the end reads the
  // result as unsigned. Bit i goes to bit 31 - i in 5 rounds of swaps.
  y = ((y >>> 1) & 0x55555555) | ((y & 0x55555555) << 1);
  y = ((y >>> 2) & 0x33333333) | ((y & 0x33333333) << 2);
  y = ((y >>> 4) & 0x0f0f0f0f) | ((y & 0x0f0f0f0f) << 4);
  y = ((y >>> 8) & 0x00ff00ff) | ((y & 0x00ff00ff) << 8);
  y = ((y >>> 16) | ((y & 0x0000ffff) << 16)) >>> 0;
  out.push(String(y));
}
process.stdout.write(out.join("\n") + "\n");
