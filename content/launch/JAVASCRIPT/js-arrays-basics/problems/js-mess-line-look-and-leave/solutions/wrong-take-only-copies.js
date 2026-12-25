const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function look(line, pos, k) {
  return line.slice(pos - 1, pos - 1 + k);
}

function take(line, pos, k) {
  return line.slice(pos - 1, pos - 1 + k);
}

const n = Number(data[0]);
const q = Number(data[1]);
const line = data.slice(2, 2 + n);
const out = [];
const show = (a) => (a.length ? a.join(" ") : "-");
let at = 2 + n;
for (let i = 0; i < q; i++) {
  const op = data[at];
  const pos = Number(data[at + 1]);
  const k = Number(data[at + 2]);
  at += 3;
  out.push(show(op === "look" ? look(line, pos, k) : take(line, pos, k)));
}
out.push(show(line));
console.log(out.join("\n"));
