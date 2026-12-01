const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const w = Number(data[1 + 3 * k]), a = Number(data[2 + 3 * k]), b = Number(data[3 + 3 * k]);
  // Seats are numbered from 1, so shift to 0 first, divide, and shift back.
  const ra = Math.floor((a - 1) / w) + 1, ca = ((a - 1) % w) + 1;
  const rb = Math.floor((b - 1) / w) + 1, cb = ((b - 1) % w) + 1;
  out.push(String(Math.abs(ra - rb) + Math.abs(ca - cb)));
}
process.stdout.write(out.join("\n") + "\n");
