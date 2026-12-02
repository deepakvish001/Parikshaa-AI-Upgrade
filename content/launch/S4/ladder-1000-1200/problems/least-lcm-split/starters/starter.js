const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(n) {
  // TODO: return the line for 1 festival: the first common beat, then a and b.
  return "";
}

const t = Number(data[0]);
const out = [];
for (let c = 0; c < t; c++) out.push(String(solve(Number(data[1 + c]))));
// TODO: print one line per festival.
