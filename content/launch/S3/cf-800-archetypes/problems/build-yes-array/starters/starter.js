const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// s can pass 2^53: use BigInt for it. Return 1 line: n amounts separated by spaces, or "-1".
function solve(n, s) {
  // TODO
  return "-1";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(solve(Number(data[1 + 2 * k]), BigInt(data[2 + 2 * k])));
process.stdout.write(out.join("\n") + "\n");
