const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return null when impossible, or a string of x 'a' and y 'b' with no equal neighbours.
function solve(x, y) {
  // TODO
  return null;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const s = solve(Number(data[1 + 2 * k]), Number(data[2 + 2 * k]));
  if (s === null) out.push("NO");
  else out.push("YES", s);
}
process.stdout.write(out.join("\n") + "\n");
