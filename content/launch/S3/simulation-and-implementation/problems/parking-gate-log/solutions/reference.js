// Follow the register line by line; a freed space goes to the front of the waiting line.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const WAITING = 1, PARKED = 2, GONE = 3;
let pos = 0;
const c = Number(data[pos++]);
const q = Number(data[pos++]);
const got = [-1];
const state = [0];
const line = [];
let head = 0;
let freeSpaces = c;
function park(x, t) {
  state[x] = PARKED;
  got[x] = t;
}
for (let i = 0; i < q; i++) {
  if (data[pos] === "A") {
    const t = Number(data[pos + 1]);
    pos += 2;
    got.push(-1);
    state.push(WAITING);
    const x = got.length - 1;
    if (freeSpaces > 0) {
      freeSpaces--;
      park(x, t);
    } else {
      line.push(x);
    }
  } else {
    const x = Number(data[pos + 1]);
    const t = Number(data[pos + 2]);
    pos += 3;
    if (state[x] === WAITING) {
      state[x] = GONE;
      continue;
    }
    state[x] = GONE;
    while (head < line.length && state[line[head]] === GONE) head++;
    if (head < line.length) park(line[head++], t);
    else freeSpaces++;
  }
}
process.stdout.write(got.slice(1).join("\n") + "\n");
