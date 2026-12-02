const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(n) {
  // TODO: return n different non-zero integers (one line, separated by spaces) whose sum is 0,
  // or "-1" if that is impossible.
  return "";
}

const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) out.push(solve(Number(data[i])));
process.stdout.write(out.join("\n") + "\n");
