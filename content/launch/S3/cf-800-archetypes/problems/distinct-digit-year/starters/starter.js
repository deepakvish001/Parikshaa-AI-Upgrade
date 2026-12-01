const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return "before after": the years around y whose digits are all different (-1 if none).
function solve(y) {
  // TODO
  return "-1 -1";
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) out.push(solve(Number(data[k])));
process.stdout.write(out.join("\n") + "\n");
