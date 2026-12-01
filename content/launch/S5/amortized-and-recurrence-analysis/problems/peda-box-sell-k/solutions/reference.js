const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The pile of peda boxes is a stack: the top is the box added last.
const pile = [];
let cost = 0;

// Put box w on top. Handling one box costs 1.
function addBox(w) {
  pile.push(w);
  cost += 1;
}

// Sell up to k boxes from the top: the work is min(k, size), never k.
function sellBoxes(k) {
  const m = Math.min(k, pile.length);
  pile.length -= m;
  cost += m;
  return m;
}

const q = Number(data[0]);
let pos = 1;
for (let i = 0; i < q; i++) {
  const op = data[pos];
  const v = Number(data[pos + 1]);
  pos += 2;
  if (op === "add") addBox(v);
  else sellBoxes(v);
}
process.stdout.write(cost + "\n" + (pile.length === 0 ? "EMPTY" : String(pile[pile.length - 1])) + "\n");
