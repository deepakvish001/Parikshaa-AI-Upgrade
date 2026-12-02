const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(n, k) {
  // TODO: n and k are strings (they can be up to 10^18). Return the number of best code lists
  // modulo 10^9 + 7.
  return "";
}

const t = Number(data[0]);
const out = [];
for (let c = 0; c < t; c++) out.push(String(solve(data[1 + 2 * c], data[2 + 2 * c])));
// TODO: print one line per fair.
