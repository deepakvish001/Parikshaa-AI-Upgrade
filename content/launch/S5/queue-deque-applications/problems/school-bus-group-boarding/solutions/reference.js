const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The line of groups as a queue on an array: groups[head..n-1] are still waiting.
// Sums stay below about 2.5 * 10^13, under 2^53, so plain numbers are exact.
const n = Number(data[0]);
const m = Number(data[1]);
const groups = [];
for (let i = 0; i < n; i++) groups.push(Number(data[2 + i]));
let head = 0;

function boardBus(c) {
  // Groups board from the front while the whole front group fits; the first group that does not fit stops it.
  let seats = c;
  let boarded = 0;
  while (head < n && groups[head] <= seats) {
    seats -= groups[head];
    boarded += groups[head];
    head++;
  }
  return boarded;
}

function groupsLeft() {
  return n - head;
}

const out = [];
for (let j = 0; j < m; j++) out.push(String(boardBus(Number(data[2 + n + j]))));
out.push(String(groupsLeft()));
process.stdout.write(out.join("\n") + "\n");
