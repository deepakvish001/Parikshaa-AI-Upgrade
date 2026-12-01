const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// buf[0..size-1] is the text; cells beyond keep their old letters for undo of a delete.
const buf = [];
let size = 0;
// Edits: ["T", typed, covered] or ["D", count].
const undoStack = [];
let redoStack = [];

function put(c) {
  let old = "";
  if (size < buf.length) {
    old = buf[size];
    buf[size] = c;
  } else buf.push(c);
  size++;
  return old;
}

function typeChar(c) {
  const old = put(c);
  undoStack.push(["T", c, old]);
  redoStack = [];
}

function deleteLast(k) {
  const d = Math.min(k, size);
  if (d === 0) return;
  size -= d;
  undoStack.push(["D", d]);
  redoStack = [];
}

function undo() {
  if (undoStack.length === 0) return;
  const e = undoStack.pop();
  if (e[0] === "T") {
    size--;
    buf[size] = e[2];
  } else size += e[1];
  redoStack.push(e);
}

function redo() {
  if (redoStack.length === 0) return;
  const e = redoStack.pop();
  if (e[0] === "T") put(e[1]);
  else size -= e[1];
  undoStack.push(e);
}

function charAt(p) {
  return p > size ? "-" : buf[p - 1];
}

const q = Number(data[0]);
let pos = 1;
const out = [];
for (let i = 0; i < q; i++) {
  const c = data[pos++];
  if (c === "T") typeChar(data[pos++]);
  else if (c === "D") deleteLast(Number(data[pos++]));
  else if (c === "U") undo();
  else if (c === "R") redo();
  else out.push(charAt(Number(data[pos++])));
}
process.stdout.write(out.join("\n") + (out.length ? "\n" : ""));
