const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(n, k) {
  // TODO: return the lines to print for 1 trip: "NO", or "YES" and the k counts.
  return [];
}

const t = Number(data[0]);
const out = [];
for (let c = 0; c < t; c++) {
  out.push(...solve(Number(data[1 + 2 * c]), Number(data[2 + 2 * c])));
}
process.stdout.write(out.join("\n") + "\n");
