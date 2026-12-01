const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The start is person 1. Make at most k - 1 moves, but stop as soon as cur is 0 (null).
function kthValue(start, k, val, nxt) {
  let cur = start;
  let steps = 0;
  while (steps < k - 1 && cur !== 0) {
    cur = nxt[cur];
    steps++;
  }
  return cur === 0 ? -1 : val[cur];
}

const n = Number(data[0]);
const q = Number(data[1]);
// Index 0 is the null student; real students are 1..n.
const val = [0];
const nxt = [0];
for (let i = 0; i < n; i++) val.push(Number(data[2 + i]));
for (let i = 0; i < n; i++) nxt.push(Number(data[2 + n + i]));
const out = [];
let pos = 2 + 2 * n;
for (let t = 0; t < q; t++) {
  const ans = kthValue(Number(data[pos]), Number(data[pos + 1]), val, nxt);
  pos += 2;
  out.push(ans === -1 ? "none" : String(ans));
}
process.stdout.write(out.join("\n") + "\n");
