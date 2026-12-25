const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// e[i] is the board of tent i+1. Return the paths as [tent, tent], or null.
function campPaths(n, e) {
  let top = 0;
  for (const x of e) top = Math.max(top, x);
  const mid = Math.floor((top + 1) / 2);
  if (top >= n) return null;
  const withNumber = Array.from({ length: top + 1 }, () => []);
  e.forEach((v, i) => withNumber[v].push(i + 1));
  for (let v = 0; v <= top; v++) {
    const have = withNumber[v].length;
    if (v < mid && have) return null;
    if (v === mid && have !== 1 + (top % 2)) return null;
    if (v > mid && have < 2) return null;
  }
  const path = [];
  for (let i = 0; i <= top; i++) path.push(withNumber[Math.max(i, top - i)].pop());
  const edges = [];
  for (let i = 0; i < top; i++) edges.push([path[i], path[i + 1]]);
  for (let v = mid + 1; v <= top; v++) {
    for (const tent of withNumber[v]) edges.push([path[v - 1], tent]);
  }
  return edges;
}

const n = data[0];
const edges = campPaths(n, data.slice(1));
if (edges === null) console.log("NO");
else console.log(["YES", ...edges.map((x) => x.join(" "))].join("\n"));
