const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The turn order is a queue of tickets (player, stamp), kept as two parallel rings of ints.
// A player who leaves is not searched for: their stamp is cleared, and their old ticket is thrown away later,
// when it reaches the front. stampOf[x] is the stamp of x's current ticket, or 0 if x is not in the line.
const q = Number(data[0]);
const cap = q + 1;
const who = new Int32Array(cap);
const tag = new Int32Array(cap);
let head = 0;
let size = 0;
const stampOf = new Int32Array(100001);
let clockNow = 0;

function pushTicket(x, s) {
  const at = (head + size) % cap;
  who[at] = x;
  tag[at] = s;
  size++;
}

function joinPlayer(x) {
  clockNow++;
  stampOf[x] = clockNow;
  pushTicket(x, clockNow);
}

function leavePlayer(x) {
  stampOf[x] = 0;
}

function cleanFront() {
  // Throw away tickets at the front that no longer belong to a player in the line.
  while (size > 0 && stampOf[who[head]] !== tag[head]) {
    head = (head + 1) % cap;
    size--;
  }
}

function takeTurn() {
  // The front player plays and goes to the back with the same ticket. Return them, or -1 if nobody is there.
  cleanFront();
  if (size === 0) return -1;
  const x = who[head];
  const s = tag[head];
  head = (head + 1) % cap;
  size--;
  pushTicket(x, s);
  return x;
}

function nextPlayer() {
  cleanFront();
  return size === 0 ? -1 : who[head];
}

const out = [];
let p = 1;
for (let i = 0; i < q; i++) {
  const op = data[p++];
  if (op === "J") joinPlayer(Number(data[p++]));
  else if (op === "L") leavePlayer(Number(data[p++]));
  else {
    const x = op === "T" ? takeTurn() : nextPlayer();
    out.push(x === -1 ? "EMPTY" : String(x));
  }
}
process.stdout.write(out.join("\n") + (out.length ? "\n" : ""));
