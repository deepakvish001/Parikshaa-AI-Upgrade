const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(n, k) {
  // TODO: return n numbers from 0..10^9 (one line, separated by spaces) whose MEX is exactly k,
  // or "-1" if that is impossible.
  return "";
}

const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) out.push(solve(Number(data[1 + 2 * i]), Number(data[2 + 2 * i])));
process.stdout.write(out.join("\n") + "\n");
