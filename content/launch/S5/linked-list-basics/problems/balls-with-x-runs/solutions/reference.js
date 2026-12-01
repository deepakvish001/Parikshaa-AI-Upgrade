const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// run[i] is the runs of card i, nxt[i] the card after it (0 = none).
// Return the positions (1 = the head) of every card with exactly x runs.
function findAll(run, nxt, head, x) {
  const found = [];
  let pos = 0;
  for (let cur = head; cur !== 0; cur = nxt[cur]) {
    pos++;
    if (run[cur] === x) found.push(pos);
  }
  return found;
}

let p = 0;
const t = data[p++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[p++];
  const head = data[p++];
  const x = data[p++];
  const run = new Int32Array(n + 1), nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) run[i] = data[p++];
  for (let i = 1; i <= n; i++) nxt[i] = data[p++];
  const found = findAll(run, nxt, head, x);
  out.push([found.length, ...found].join(" "));
}
process.stdout.write(out.join("\n") + "\n");
