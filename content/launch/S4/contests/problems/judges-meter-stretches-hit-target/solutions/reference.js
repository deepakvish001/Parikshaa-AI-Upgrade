const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countStretches(a, target) {
  const seen = [new Map([[0, 1]]), new Map()];
  let q = 0;
  let total = 0;
  for (let r = 1; r <= a.length; r++) {
    q = a[r - 1] - q;
    const p = r % 2;
    total += (seen[p].get(q - target) || 0) + (seen[1 - p].get(target - q) || 0);
    seen[p].set(q, (seen[p].get(q) || 0) + 1);
  }
  return total;
}

console.log(String(countStretches(data.slice(2, 2 + data[0]), data[1])));
