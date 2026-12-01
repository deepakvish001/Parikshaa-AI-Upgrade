const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// The fewest presses (UP: + any positive odd number, DOWN: - 2) from a to b.
function solve(a, b) {
  // TODO
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) out.push(String(solve(Number(data[2 * i - 1]), Number(data[2 * i]))));
process.stdout.write(out.join("\n") + "\n");
