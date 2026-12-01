const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// The pool: node i has value val[i] and next nxt[i]; node 0 is null.
let val = [0];
let nxt = [0];
let head = 0;
let tail = 0;

// Add a node with value v at the end of the list, keeping head and tail correct.
function pushBack(v) {
  const node = val.length;
  val.push(v);
  nxt.push(0); // the new node is the last one: its next is null
  if (head === 0) head = node;
  else nxt[tail] = node;
  tail = node; // the tail always moves to the new node
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++];
  val = [0];
  nxt = [0];
  head = 0;
  tail = 0;
  for (let i = 0; i < n; i++) pushBack(data[pos++]);
  let length = 0;
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) {
    length++;
    line.push(val[cur]);
  }
  out.push(String(length));
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
