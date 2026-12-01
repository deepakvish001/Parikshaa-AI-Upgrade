const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// nxt[i] is the board after board i; 0 means the trail ends at an exit.
// Returns [mu, lam]: boards before the loop, and boards on the loop (lam = 0 if there is no loop).
function tailAndLoop(nxt, s) {
  let slow = s;
  let fast = s;
  let met = false;
  // Floyd: slow moves 1 board, fast moves 2 boards.
  while (nxt[fast] !== 0 && nxt[nxt[fast]] !== 0) {
    slow = nxt[slow];
    fast = nxt[nxt[fast]];
    if (slow === fast) {
      met = true;
      break;
    }
  }
  if (!met) {
    // No loop: every board on the trail is part of the approach.
    let length = 0;
    let cur = s;
    while (cur !== 0) {
      length++;
      cur = nxt[cur];
    }
    return [length, 0];
  }
  // Loop length: walk once round the loop from the meeting board.
  let lam = 1;
  let cur = nxt[slow];
  while (cur !== slow) {
    cur = nxt[cur];
    lam++;
  }
  // Tail length: start one pointer lam boards ahead; when the gap is a whole loop they meet at the entry.
  let ahead = s;
  for (let i = 0; i < lam; i++) ahead = nxt[ahead];
  let behind = s;
  let mu = 0;
  while (behind !== ahead) {
    behind = nxt[behind];
    ahead = nxt[ahead];
    mu++;
  }
  return [mu, lam];
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const s = Number(data[pos++]);
  const nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) nxt[i] = Number(data[pos++]);
  const [mu, lam] = tailAndLoop(nxt, s);
  out.push(`${mu} ${lam}`);
}
process.stdout.write(out.join("\n") + "\n");
