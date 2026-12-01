const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Follow the arrows from start. Card 0 means "no next card" (null).
function walkChain(start, val, nxt) {
  const seen = [];
  let cur = start;
  while (cur !== 0) {
    // cur is a real card here, so reading val[cur] and nxt[cur] is safe.
    seen.push(val[cur]);
    cur = nxt[cur];
  }
  return seen;
}

const n = Number(data[0]);
const s = Number(data[1]);
// Index 0 is the null card: it is never read, it only keeps the cards at 1..n.
const val = [0];
const nxt = [0];
for (let i = 0; i < n; i++) val.push(Number(data[2 + i]));
for (let i = 0; i < n; i++) nxt.push(Number(data[2 + n + i]));
process.stdout.write(walkChain(s, val, nxt).join(" ") + "\n");
