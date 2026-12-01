const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const t = Number(data[0]);
const out = [];
for (let c = 1; c <= t; c++) {
  const n = Number(data[2 * c - 1]), k = Number(data[2 * c]);
  // k scooters with a gap between each 2 need at least 2k - 1 slots.
  if (k > Math.floor((n + 1) / 2)) {
    out.push("-1");
    continue;
  }
  // Fill from the left: "10" k times, then empty slots, cut to n characters.
  out.push(("10".repeat(k) + "0".repeat(n)).slice(0, n));
}
process.stdout.write(out.join("\n") + "\n");
