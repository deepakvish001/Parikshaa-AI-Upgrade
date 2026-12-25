const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const tally = { refused: 0 };
function closeDrawer(start, moves) {
  const left = moves.reduce((s, m) => {
    if (s + m < 0) { tally.refused++; return s; }
    return s + m;
  }, start);
  return [left, tally.refused];
}
let p = 0;
const t = data[p++];
const out = [];
for (let i = 0; i < t; i++) {
  const start = data[p++];
  const q = data[p++];
  const list = data.slice(p, p + q);
  p += q;
  const register = { reduce: (fn, ...first) => list.reduce((a, b, j) => fn(a, b, j), ...first) };
  const [left, refused] = closeDrawer(start, register);
  out.push(left + " " + refused);
}
console.log(out.join("\n"));
