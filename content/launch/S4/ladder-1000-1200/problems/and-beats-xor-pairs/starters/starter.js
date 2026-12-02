const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(n, a) {
  // TODO: a is the list of the n fitness codes. Return the number of steady pairs.
  return "";
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let c = 0; c < t; c++) {
  const n = Number(data[pos++]);
  const a = data.slice(pos, pos + n).map(Number);
  pos += n;
  out.push(String(solve(n, a)));
}
// TODO: print one line per player list.
