const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The rake is a doubly linked list kept in two arrays: prv[x] and nxt[x] are the coaches in front
// of and behind coach x. Coach 0 is the engine (a sentinel) and coach n + 1 a sentinel at the end.
// The pit line is a dead end, so the coaches out are a stack.
const n = Number(data[0]);
const q = Number(data[1]);
const prv = new Int32Array(n + 2);
const nxt = new Int32Array(n + 2);
for (let i = 0; i <= n + 1; i++) {
  prv[i] = i - 1;
  nxt[i] = i + 1;
}
const pit = [];

function detachCoach(x) {
  const a = prv[x];
  const b = nxt[x];
  nxt[a] = b; // unlink x; x keeps prv[x] and nxt[x]: that is where it comes back
  prv[b] = a;
  pit.push(x);
}

// Returns the coach that came back, or 0 if the pit line was empty.
function putBack() {
  if (pit.length === 0) return 0;
  const x = pit.pop();
  const a = prv[x];
  const b = nxt[x]; // next to each other again: every later coach is back
  nxt[a] = x;
  prv[b] = x;
  return x;
}

function neighbours(x) {
  const behind = nxt[x] === n + 1 ? 0 : nxt[x];
  return [prv[x], behind];
}

let pos = 2;
const out = [];
for (let i = 0; i < q; i++) {
  const c = data[pos++];
  if (c === "D") detachCoach(Number(data[pos++]));
  else if (c === "R") putBack();
  else {
    const [a, b] = neighbours(Number(data[pos++]));
    out.push(a + " " + b);
  }
}
process.stdout.write(out.join("\n") + "\n");
