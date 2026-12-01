// The largest answer is 2^32, far below 2^53, so a plain Number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const SIZE = { char: 1, int: 4, long: 8, double: 8 };
const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const m = Number(data[1 + 2 * q]);
  out.push(String(Math.floor((m * 1024 * 1024) / SIZE[data[2 + 2 * q]])));
}
process.stdout.write(out.join("\n") + "\n");
