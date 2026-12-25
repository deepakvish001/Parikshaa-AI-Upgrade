const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// depth[i] and nxt[i] describe buoy i (index 0 is unused). Return the length.
function deepestRun(head, depth, nxt) {
  let best = 0, run = 0, before = 0;
  for (let at = head; at !== 0; at = nxt[at]) {
    run = run > 0 && depth[at] > before ? run + 1 : 1;
    if (run > best) best = run;
    before = depth[at];
  }
  return best;
}

const n = data[0];
const head = data[1];
const depth = [0, ...data.slice(2, 2 + n)];
const nxt = [0, ...data.slice(2 + n, 2 + 2 * n)];
console.log(deepestRun(head, depth, nxt));
