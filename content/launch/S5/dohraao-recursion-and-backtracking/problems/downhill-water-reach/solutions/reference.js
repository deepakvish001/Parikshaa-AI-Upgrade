const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Iterative on purpose: the pipe tree can be 10^5 tanks deep, and Node's default stack holds
// only about 10^4 frames. Every tank is listed after its parent, then the list is walked backwards.
// The total is at most about 5 * 10^9, far below 2^53, so a Number is exact.
function waterReach(n, parent) {
  const children = Array.from({ length: n + 1 }, () => []);
  let root = 0;
  for (let v = 1; v <= n; v++) {
    if (parent[v] === 0) root = v;
    else children[parent[v]].push(v);
  }
  const order = [root];
  for (let i = 0; i < order.length; i++) for (const c of children[order[i]]) order.push(c);
  const downhill = new Array(n + 1).fill(0);
  let best = 0;
  let total = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const v = order[i];
    const r = 1 + downhill[v];
    if (parent[v] !== 0 && v > parent[v]) downhill[parent[v]] += r;
    if (r > best) best = r;
    total += r;
  }
  return [best, total];
}

const n = Number(data[0]);
const parent = [0];
for (let v = 1; v <= n; v++) parent.push(Number(data[v]));
const [best, total] = waterReach(n, parent);
process.stdout.write(best + " " + total + "\n");
