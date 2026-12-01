const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The pool: node i has card number val[i] and next node nxt[i]; node 0 is null.
// head is the person at the counter, tail the last person in the line (0 when the line is empty).
let val = [0];
let nxt = [0];
let head = 0;
let tail = 0;

function newNode(v, next) {
  val.push(v);
  nxt.push(next);
  return val.length - 1;
}

function join(v) {
  const node = newNode(v, 0); // the new person is the last one: next is null
  if (head === 0) head = node;
  else nxt[tail] = node;
  tail = node;
}

function vip(v) {
  const node = newNode(v, head); // the new person stands in front of the old first person
  head = node;
  if (tail === 0) tail = node; // the line was empty: the new person is also the last
}

// Returns the card served, or 0 when the line is empty.
function serve() {
  if (head === 0) return 0;
  const node = head;
  head = nxt[node];
  if (head === 0) tail = 0;
  return val[node];
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const q = Number(data[pos++]);
  val = [0];
  nxt = [0];
  head = 0;
  tail = 0;
  for (let i = 0; i < q; i++) {
    const op = data[pos++];
    if (op === "join") join(Number(data[pos++]));
    else if (op === "vip") vip(Number(data[pos++]));
    else {
      const got = serve();
      out.push(got !== 0 ? String(got) : "empty");
    }
  }
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(val[cur]);
  out.push(line.length > 0 ? line.join(" ") : "empty");
}
process.stdout.write(out.join("\n") + "\n");
