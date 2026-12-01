const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The playlist lives in an array pool: node k has the song val[k] and the link nxt[k] (-1 = none).
// Node 0 is a dummy in front of the first song. cur is the current song's node (-1 when the
// playlist is empty) and prev is the node just before it, so nxt[prev] === cur whenever cur !== -1.
const val = [0];
const nxt = [-1];
let prev = 0;
let cur = -1;

function newNode(x) {
  val.push(x);
  nxt.push(-1);
  return val.length - 1;
}

function addAfter(x) {
  const k = newNode(x);
  if (cur === -1) {
    nxt[0] = k;
    prev = 0;
    cur = k;
    return;
  }
  nxt[k] = nxt[cur];
  nxt[cur] = k;
}

function deleteCurrent() {
  if (cur === -1) return;
  nxt[prev] = nxt[cur];
  if (nxt[prev] === -1) prev = 0; // cur was the last song: start again from the first one
  cur = nxt[prev];
}

function moveNext() {
  if (cur === -1) return;
  if (nxt[cur] === -1) prev = 0; // from the last song, go back to the first one
  else prev = cur;
  cur = nxt[prev];
}

function goFirst() {
  if (cur === -1) return;
  prev = 0;
  cur = nxt[0];
}

let pos = 0;
const n = Number(data[pos++]);
let q = Number(data[pos++]);
let last = 0;
for (let i = 0; i < n; i++) {
  const k = newNode(Number(data[pos++]));
  nxt[last] = k;
  last = k;
}
prev = 0;
cur = nxt[0];
const out = [];
while (q-- > 0) {
  const c = data[pos++];
  if (c === "add") addAfter(Number(data[pos++]));
  else if (c === "del") deleteCurrent();
  else if (c === "next") moveNext();
  else goFirst();
  out.push(String(cur !== -1 ? val[cur] : 0));
}
const songs = [];
for (let k = nxt[0]; k !== -1; k = nxt[k]) songs.push(val[k]);
out.push(songs.length ? songs.join(" ") : "EMPTY");
process.stdout.write(out.join("\n") + "\n");
