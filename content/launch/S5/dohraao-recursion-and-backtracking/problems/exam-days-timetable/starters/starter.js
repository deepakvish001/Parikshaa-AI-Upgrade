const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// allowed[v]: bitmask of the free days of paper v (bit d - 1 for day d); adj[v]: papers that clash with v.
// Return the day of every paper (days count from 1).
function planDays(n, k, allowed, adj) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
let pos = 0;
const n = Number(data[pos++]);
const k = Number(data[pos++]);
const m = Number(data[pos++]);
const allowed = [];
for (let v = 0; v < n; v++) {
  const c = Number(data[pos++]);
  let mask = 0;
  for (let t = 0; t < c; t++) mask |= 1 << (Number(data[pos++]) - 1);
  allowed.push(mask);
}
const adj = Array.from({ length: n }, () => []);
for (let e = 0; e < m; e++) {
  const u = Number(data[pos++]) - 1;
  const v = Number(data[pos++]) - 1;
  adj[u].push(v);
  adj[v].push(u);
}
process.stdout.write(planDays(n, k, allowed, adj).join(" ") + "\n");
