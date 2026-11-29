const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Add each value of v to the end of pos (> 0) or neg (< 0). A 0 is a draw: it goes in neither.
function splitBySign(v, pos, neg) {
  for (let i = 0; i < v.length; i++) {
    const x = v[i];
    if (x > 0) pos.push(x);
    else if (x < 0) neg.push(x);
  }
}

// The text of one output line: the values with single spaces, or EMPTY.
function lineOf(w) {
  if (w.length === 0) return "EMPTY";
  return w.join(" ");
}

const n = Number(data[0]);
const v = [];
for (let i = 0; i < n; i++) v.push(Number(data[1 + i]));
const pos = [];
const neg = [];
splitBySign(v, pos, neg);
process.stdout.write(lineOf(pos) + "\n" + lineOf(neg) + "\n");
