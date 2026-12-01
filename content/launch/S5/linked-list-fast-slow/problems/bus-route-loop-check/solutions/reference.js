const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the stop after stop i (0 = the depot, where the route ends); stops are 1..n.
// Floyd: slow moves one stop per round, fast moves two. If the route ends, fast reaches
// the depot first. If it loops, fast laps slow inside the loop and they meet.
function hasLoop(nxt, head) {
  let slow = head, fast = head;
  while (fast !== 0 && nxt[fast] !== 0) {
    slow = nxt[slow];
    fast = nxt[nxt[fast]];
    if (slow === fast) return true;
  }
  return false;
}

let p = 0;
const t = data[p++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[p++];
  const head = data[p++];
  const nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) nxt[i] = data[p++];
  out.push(hasLoop(nxt, head) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
