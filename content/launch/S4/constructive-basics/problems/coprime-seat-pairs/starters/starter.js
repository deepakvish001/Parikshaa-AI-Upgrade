const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(n, x, y) {
  // TODO: return the lines for 1 quiz night: n lines "a b" that use every token 1..2n once,
  // include the team x y, and have gcd(a, b) = 1 in every team. Or ["-1"].
  return [];
}

const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) out.push(...solve(Number(data[1 + 3 * i]), Number(data[2 + 3 * i]), Number(data[3 + 3 * i])));
process.stdout.write(out.join("\n") + "\n");
