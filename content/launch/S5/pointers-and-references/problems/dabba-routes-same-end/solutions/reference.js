const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Walk to the last station of the route: the one whose arrow is 0 (null). start is never 0.
function lastNode(start, nxt) {
  let cur = start;
  while (nxt[cur] !== 0) cur = nxt[cur];
  return cur;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const x = Number(data[pos++]);
  const y = Number(data[pos++]);
  // val is read but never compared: equal area codes do NOT mean the same station.
  pos += n;
  const nxt = [0];
  for (let i = 0; i < n; i++) nxt.push(Number(data[pos++]));
  out.push(lastNode(x, nxt) === lastNode(y, nxt) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
