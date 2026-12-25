const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// parent[i], colour[i] ("R" or "B") for i = 1..n. Return the three counts.
function polePairs(n, parent, colour) {
  const blue = new Int32Array(n + 1), red = new Int32Array(n + 1), above = new Int32Array(n + 1);
  const node = new Int32Array(n + 1), twin = new Int32Array(n + 1), side = new Array(n + 1).fill(" ");
  const same = new Float64Array(n + 1);
  let nodes = 1;
  for (let i = 1; i <= n; i++) {
    const p = node[parent[i]];
    let child = colour[i] === "R" ? red[p] : blue[p];
    if (child === 0) {
      child = nodes++;
      if (colour[i] === "R") red[p] = child;
      else blue[p] = child;
      above[child] = p;
      side[child] = colour[i];
    }
    node[i] = child;
    same[child]++;
  }
  const inside = same.slice(), start = new Float64Array(nodes), before = new Float64Array(nodes);
  const lower = new Float64Array(nodes);
  for (let v = nodes - 1; v > 0; v--) inside[above[v]] += inside[v];
  for (let v = 0; v < nodes; v++) {
    const p = above[v];
    if (v > 0) start[v] = side[v] === "R" ? before[p] + same[p] : start[p];
    before[v] = start[v] + (blue[v] ? inside[blue[v]] : 0);
  }
  let rani = 0, equal = 0;
  for (let v = 1; v < nodes; v++) {
    const q = twin[above[v]];
    const want = q < 0 ? 0 : side[v] === "R" ? blue[q] : red[q];
    twin[v] = want > 0 ? want : -1;
    if (want > 0) lower[v] = before[want];
    else if (q < 0) lower[v] = lower[above[v]];
    else lower[v] = side[v] === "R" ? before[q] : before[q] + same[q];
    const opposite = want > 0 ? same[want] : 0;
    equal += same[v] * opposite;
    rani += same[v] * (n - lower[v] - opposite);
  }
  if (red[0]) rani -= inside[red[0]];  // a design is not a pair with itself
  rani /= 2;
  equal /= 2;
  return [rani, equal, (n * (n - 1)) / 2 - rani - equal];
}

const n = Number(data[0]);
const parent = [0];
for (let i = 1; i <= n; i++) parent.push(Number(data[i]));
console.log(polePairs(n, parent, " " + data[n + 1]).join(" "));
