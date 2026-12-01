const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Every opened page is a node in one array pool: node k has the page name[k],
// the link back prv[k] and the link forward nxt[k] (-1 = none).
const name = [];
const prv = [];
const nxt = [];
let cur = 0;

function newNode(page) {
  name.push(page);
  prv.push(-1);
  nxt.push(-1);
  return name.length - 1;
}

function visitPage(page) {
  // Open a new page right after the current one; the old forward part is cut off.
  const node = newNode(page);
  prv[node] = cur;
  nxt[cur] = node;
  cur = node;
  return name[cur];
}

function goBack(k) {
  // Walk back at most k pages; stop early at the first page (prv = -1).
  let steps = 0;
  while (steps < k && prv[cur] !== -1) {
    cur = prv[cur];
    steps++;
  }
  return name[cur];
}

function goForward(k) {
  // Walk forward at most k pages; stop early at the last page (nxt = -1).
  let steps = 0;
  while (steps < k && nxt[cur] !== -1) {
    cur = nxt[cur];
    steps++;
  }
  return name[cur];
}

const q = Number(data[0]);
newNode("home");
const out = [];
let pos = 1;
for (let i = 0; i < q; i++) {
  const cmd = data[pos];
  const arg = data[pos + 1];
  pos += 2;
  if (cmd === "visit") out.push(visitPage(arg));
  else if (cmd === "back") out.push(goBack(Number(arg)));
  else out.push(goForward(Number(arg)));
}
process.stdout.write(out.join("\n") + "\n");
