const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Wrong: the natural recursion, run as it is. Node's default stack holds only about 10^4 frames,
// so on a pipe tree 10^5 tanks deep it throws "Maximum call stack size exceeded".
const n = Number(data[0]);
const children = Array.from({ length: n + 1 }, () => []);
let root = 0;
for (let v = 1; v <= n; v++) {
  const p = Number(data[v]);
  if (p === 0) root = v;
  else children[p].push(v);
}
const reach = new Array(n + 1).fill(0);
function reachOf(v) {
  let r = 1;
  for (const c of children[v]) {
    const sub = reachOf(c);
    if (c > v) r += sub;
  }
  reach[v] = r;
  return r;
}
reachOf(root);
let best = 0;
let total = 0;
for (let v = 1; v <= n; v++) {
  if (reach[v] > best) best = reach[v];
  total += reach[v];
}
process.stdout.write(best + " " + total + "\n");
