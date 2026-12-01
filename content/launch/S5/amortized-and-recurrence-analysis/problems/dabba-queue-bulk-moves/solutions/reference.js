const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Crate A holds a dabbas, crate B holds b dabbas. The oldest waiting dabba is number gone + 1.
// All counts stay below 2^53 (at most 5 * 10^13), so Numbers are exact.
let a = 0;
let b = 0;
let gone = 0;
let moves = 0;

function carryAll() {
  moves += a;
  b += a;
  a = 0;
}

function addDabbas(k) {
  a += k;
}

function removeDabbas(k) {
  gone += k;
  if (b < k) {
    k -= b;
    b = 0;
    carryAll();
  }
  b -= k;
}

function peekOldest() {
  if (a + b === 0) return -1;
  if (b === 0) carryAll();
  return gone + 1;
}

const q = Number(data[0]);
let pos = 1;
const out = [];
let best = 0;
for (let i = 0; i < q; i++) {
  const op = data[pos++];
  const before = moves;
  if (op === "+") addDabbas(Number(data[pos++]));
  else if (op === "-") removeDabbas(Number(data[pos++]));
  else {
    const x = peekOldest();
    out.push(x === -1 ? "EMPTY" : String(x));
  }
  best = Math.max(best, moves - before);
}
out.push(moves + " " + best);
process.stdout.write(out.join("\n") + "\n");
