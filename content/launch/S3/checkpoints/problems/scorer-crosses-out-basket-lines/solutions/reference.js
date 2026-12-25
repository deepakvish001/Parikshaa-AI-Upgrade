const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// ops[i] is ["add", name, points] or ["cross"]. Return [name, total].
function bestScorer(ops) {
  const lines = [];
  for (const op of ops) {
    if (op[0] === "add") lines.push(op);
    else if (lines.length) lines.pop();
  }
  const total = new Map();
  for (const [, name, points] of lines) total.set(name, (total.get(name) || 0) + Number(points));
  let best = "none";
  let most = 0;
  for (const [name, value] of total) {
    if (value > most || (value === most && name < best)) {
      best = name;
      most = value;
    }
  }
  return [best, most];
}

const ops = [];
let at = 1;
for (let i = 0; i < Number(data[0]); i++) {
  if (data[at] === "add") {
    ops.push(["add", data[at + 1], data[at + 2]]);
    at += 3;
  } else {
    ops.push(["cross"]);
    at += 1;
  }
}
console.log(bestScorer(ops).join(" "));
