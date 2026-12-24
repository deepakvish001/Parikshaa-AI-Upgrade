const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[v] for v = 2..n, size[v] for v = 1..n. Return [folder, difference].
function bestFolder(n, parent, size) {
  const under = size.slice();
  for (let v = n; v >= 2; v--) under[parent[v]] += under[v];
  const total = under[1];
  let folder = 2;
  let difference = Math.abs(total - 2 * under[2]);
  for (let v = 3; v <= n; v++) {
    const gap = Math.abs(total - 2 * under[v]);
    if (gap < difference) {
      difference = gap;
      folder = v;
    }
  }
  return [folder, difference];
}

const n = data[0];
const parent = [0, 0, ...data.slice(1, n)];
const size = [0, ...data.slice(n)];
console.log(bestFolder(n, parent, size).join(" "));
