const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// nxt[i] is the stop after stop i; 0 means the route ends at the depot.
function loopEntry(nxt, s) {
  let slow = s;
  let fast = s;
  // Phase 1: slow moves 1 stop, fast moves 2 stops, until they meet or fast falls off the end.
  while (true) {
    if (nxt[fast] === 0 || nxt[nxt[fast]] === 0) return -1;
    slow = nxt[slow];
    fast = nxt[nxt[fast]];
    if (slow === fast) break;
  }
  // Phase 2: slow goes back to the start; both move 1 stop. They meet at the loop entry.
  slow = s;
  while (slow !== fast) {
    slow = nxt[slow];
    fast = nxt[fast];
  }
  return slow;
}

// Walk round the loop once: the stop whose arrow points back to entry closes the ring.
function loopCloser(nxt, entry) {
  let cur = entry;
  while (nxt[cur] !== entry) cur = nxt[cur];
  return cur;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const s = Number(data[pos++]);
  const nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) nxt[i] = Number(data[pos++]);
  const entry = loopEntry(nxt, s);
  out.push(entry === -1 ? "-1" : `${entry} ${loopCloser(nxt, entry)}`);
}
process.stdout.write(out.join("\n") + "\n");
