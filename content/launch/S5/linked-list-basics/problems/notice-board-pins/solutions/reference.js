const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// The pool: node i has value val[i] and next nxt[i]; node 0 is null.
let val = [0];
let nxt = [0];

// Make a new node with value v in front of the list that starts at head. Return the new head.
function pushFront(head, v) {
  const node = val.length; // the next free slot of the pool
  val.push(v);
  nxt.push(head); // the new node points to the old first node (0 if the list was empty)
  return node;
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++];
  val = [0];
  nxt = [0];
  let head = 0;
  for (let i = 0; i < n; i++) head = pushFront(head, data[pos++]);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(val[cur]);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
