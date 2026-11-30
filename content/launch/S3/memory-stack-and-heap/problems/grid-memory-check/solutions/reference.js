// The largest need is 8 * 10^12, below 2^53, so a plain Number is exact here.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const SIZE = { char: 1, int: 4, long: 8, double: 8 };
const LIMIT = 256 * 1024 * 1024;
const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const r = Number(data[1 + 3 * q]);
  const c = Number(data[2 + 3 * q]);
  const need = r * c * SIZE[data[3 + 3 * q]];
  out.push(need + " " + (need <= LIMIT ? "FITS" : "TOO-BIG"));
}
process.stdout.write(out.join("\n") + "\n");
