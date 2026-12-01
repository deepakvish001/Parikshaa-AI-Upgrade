const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Three parallel stacks, one entry per box (index 0 is the bottom box):
//   wts[i] = the weight of box i, mins[i] = the lightest weight among boxes 0..i,
//   cnts[i] = how many of boxes 0..i have that lightest weight.
const wts = [];
const mins = [];
const cnts = [];

function addBox(w) {
  let mn, cnt;
  const top = wts.length - 1;
  if (wts.length === 0 || w < mins[top]) { mn = w; cnt = 1; }
  else if (w === mins[top]) { mn = w; cnt = cnts[top] + 1; }
  else { mn = mins[top]; cnt = cnts[top]; }
  wts.push(w);
  mins.push(mn);
  cnts.push(cnt);
}

function sellBox() {
  if (wts.length === 0) return -1;
  mins.pop();
  cnts.pop();
  return wts.pop();
}

// Returns [lightest weight, how many boxes have it], or null for an empty pile.
function lightest() {
  if (wts.length === 0) return null;
  return [mins[mins.length - 1], cnts[cnts.length - 1]];
}

const q = Number(data[0]);
const out = [];
let i = 1;
for (let k = 0; k < q; k++) {
  const cmd = data[i++];
  if (cmd === "add") {
    addBox(Number(data[i++]));
  } else if (cmd === "sell") {
    const w = sellBox();
    out.push(w === -1 ? "EMPTY" : String(w));
  } else {
    const r = lightest();
    out.push(r === null ? "EMPTY" : r[0] + " " + r[1]);
  }
}
process.stdout.write(out.join("\n") + "\n");
