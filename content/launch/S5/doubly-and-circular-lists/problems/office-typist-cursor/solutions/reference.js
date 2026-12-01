const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The text is a doubly linked list in an array pool with two sentinels:
// node 0 is HEAD (before the first letter) and node 1 is TAIL (after the last letter).
// cur is the node just LEFT of the cursor (HEAD when the cursor is at the start).
const HEAD = 0;
const TAIL = 1;
const ch = ["", ""];
const prv = [-1, HEAD];
const nxt = [TAIL, -1];
let cur = HEAD;

function insertChar(c) {
  // Put a new node between cur and the node after it; the cursor moves past it.
  const node = ch.length;
  ch.push(c);
  const after = nxt[cur];
  prv.push(cur);
  nxt.push(after);
  nxt[cur] = node;
  prv[after] = node;
  cur = node;
}

function backspace() {
  // Remove the node left of the cursor, if there is one (cur is not HEAD).
  if (cur === HEAD) return;
  const before = prv[cur];
  const after = nxt[cur];
  nxt[before] = after;
  prv[after] = before;
  cur = before;
}

function moveLeft() {
  if (cur !== HEAD) cur = prv[cur];
}

function moveRight() {
  if (nxt[cur] !== TAIL) cur = nxt[cur];
}

const n = Number(data[0]);
let pos = 1;
for (let i = 0; i < n; i++) {
  const cmd = data[pos++];
  if (cmd === "I") insertChar(data[pos++]);
  else if (cmd === "B") backspace();
  else if (cmd === "L") moveLeft();
  else moveRight();
}
const letters = [];
for (let k = nxt[HEAD]; k !== TAIL; k = nxt[k]) letters.push(ch[k]);
process.stdout.write((letters.length ? letters.join("") : "EMPTY") + "\n");
