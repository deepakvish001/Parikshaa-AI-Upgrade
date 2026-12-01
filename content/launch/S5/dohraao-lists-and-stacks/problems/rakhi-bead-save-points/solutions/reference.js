const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// beads is a stack: the string, first bead at the bottom, the newest bead on top.
// knots is a second stack: each save point is the length of the string when it was tied.
// cnt[c] is how many beads of colour c are on the string; distinct counts the colours with cnt > 0.
const MAXC = 100000;
const beads = [];
const knots = [];
const cnt = new Int32Array(MAXC + 1);
let distinct = 0;

function addBead(c) {
  beads.push(c);
  cnt[c]++;
  if (cnt[c] === 1) distinct++; // a colour that was not on the string before
}

function savePoint() {
  knots.push(beads.length);
}

function goBack() {
  if (knots.length === 0) return; // no save point: nothing happens
  const mark = knots.pop(); // the newest knot is used up
  // Each bead is taken off at most once in the whole run, so all goBack calls together are O(q).
  while (beads.length > mark) {
    const c = beads.pop();
    cnt[c]--;
    if (cnt[c] === 0) distinct--; // the last bead of this colour is gone
  }
}

function colourCount() {
  return distinct;
}

const q = Number(data[0]);
let pos = 1;
const out = [];
for (let i = 0; i < q; i++) {
  const cmd = data[pos++];
  if (cmd === "+") addBead(Number(data[pos++]));
  else if (cmd === "S") savePoint();
  else if (cmd === "B") goBack();
  else out.push(String(colourCount()));
}
process.stdout.write(out.join("\n") + "\n");
