const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const FULL = 0, SHORT = 1, BROKEN = 2;

function state(shortParts, brokenParts) {
  if (brokenParts > 0 || shortParts > 1) return BROKEN;
  return shortParts === 1 ? FULL : SHORT;
}

// parent[i] is the circle joined to circle i with a smaller number, for i = 2..n.
function firstCircles(n, parent) {
  const shorts = new Int32Array(n + 1), broken = new Int32Array(n + 1), down = new Int32Array(n + 1);
  for (let v = n; v > 1; v--) {
    down[v] = state(shorts[v], broken[v]);
    if (down[v] === SHORT) shorts[parent[v]]++;
    if (down[v] === BROKEN) broken[parent[v]]++;
  }
  for (let v = 2; v <= n; v++) {
    const p = parent[v];
    const up = state(shorts[p] - (down[v] === SHORT ? 1 : 0), broken[p] - (down[v] === BROKEN ? 1 : 0));
    if (up === SHORT) shorts[v]++;
    if (up === BROKEN) broken[v]++;
  }
  let total = 0;
  for (let v = 1; v <= n; v++) if (broken[v] === 0) total++;
  return total;
}

const n = data[0];
const parent = [0, 0];
for (let i = 1; i < n; i++) parent.push(data[i]);
console.log(firstCircles(n, parent));
