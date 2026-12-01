const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The pile is a stack on two parallel arrays: vals[i] is the weight of the i-th parcel from the bottom,
// mins[i] is the lightest weight among vals[0..i]. The top is the last cell.
const vals = [];
const mins = [];
// hist is a stack of changes that can still be undone: ["+", w] or ["-", w].
const hist = [];

function putOnTop(w) {
  const low = mins.length === 0 ? w : Math.min(w, mins[mins.length - 1]);
  vals.push(w);
  mins.push(low);
}

function pushParcel(w) {
  putOnTop(w);
  hist.push(["+", w]);
}

function popParcel() {
  if (vals.length === 0) return; // an empty pile: nothing happens and nothing is recorded
  const w = vals.pop();
  mins.pop();
  hist.push(["-", w]);
}

// Cancels the newest change that is still in hist. Returns its kind, or "" if there was none.
function undoLast() {
  if (hist.length === 0) return "";
  const [kind, w] = hist.pop();
  if (kind === "+") {
    vals.pop();
    mins.pop();
  } else {
    putOnTop(w);
  }
  return kind === "+" ? "push" : "pop";
}

function lightest() {
  if (vals.length === 0) return -1;
  return mins[mins.length - 1];
}

const q = Number(data[0]);
let pos = 1;
const out = [];
for (let i = 0; i < q; i++) {
  const c = data[pos++];
  if (c === "+") pushParcel(Number(data[pos++]));
  else if (c === "-") popParcel();
  else if (c === "u") undoLast();
  else {
    const ans = lightest();
    out.push(ans === -1 ? "EMPTY" : String(ans));
  }
}
process.stdout.write(out.join("\n") + (out.length ? "\n" : ""));
