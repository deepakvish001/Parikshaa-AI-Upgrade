const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const out = [];
for (let t = 0; t < q; t++) {
  const w = Number(data[1 + 2 * t]);
  const u = Number(data[2 + 2 * t]);
  // JavaScript's bit operators work on 32-bit signed ints, so u >> 31 or 1 << 32 would go wrong here.
  // Plain arithmetic is exact: every value stays far below 2^53.
  const size = 2 ** w; // 2^w patterns
  const half = 2 ** (w - 1); // the sign bit, bit w - 1, is set exactly when u >= 2^(w - 1)
  const s = u >= half ? u - size : u;
  const v = size - 1 - u; // flipping every one of the w bits is (2^w - 1) - u
  out.push(s + " " + v);
}
process.stdout.write(out.join("\n") + "\n");
