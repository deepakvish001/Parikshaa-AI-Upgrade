const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// An action is a number: 0..6 = that many runs, 7 = a wicket.
const OUT = 7;
let score = 0;
let wk = 0;
const undoSt = []; // actions that can be undone; the last one is the newest
let redoSt = []; // actions that were undone and can be done again

// Do the action (sign = 1) or reverse it (sign = -1).
function applyAction(a, sign) {
  if (a === OUT) wk += sign;
  else score += sign * a;
}

function newAction(a) {
  applyAction(a, 1);
  undoSt.push(a);
  redoSt = [];
}

function undo() {
  if (undoSt.length === 0) return;
  const a = undoSt.pop();
  applyAction(a, -1);
  redoSt.push(a);
}

function redo() {
  if (redoSt.length === 0) return;
  const a = redoSt.pop();
  applyAction(a, 1);
  undoSt.push(a);
}

const q = Number(data[0]);
const out = [];
let i = 1;
for (let k = 0; k < q; k++) {
  const cmd = data[i++];
  if (cmd === "run") newAction(Number(data[i++]));
  else if (cmd === "out") newAction(OUT);
  else if (cmd === "undo") undo();
  else redo();
  out.push(score + "/" + wk);
}
process.stdout.write(out.join("\n") + "\n");
