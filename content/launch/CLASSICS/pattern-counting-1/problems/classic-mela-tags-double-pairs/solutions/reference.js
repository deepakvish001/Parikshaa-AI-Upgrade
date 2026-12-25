const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function canPairAll(tags) {
  const left = new Map();
  for (const x of tags) left.set(x, (left.get(x) || 0) + 1);
  const order = tags.slice().sort((a, b) => Math.abs(a) - Math.abs(b));
  for (const x of order) {
    if (left.get(x) === 0) continue;
    left.set(x, left.get(x) - 1);
    if (!left.get(2 * x)) return false;
    left.set(2 * x, left.get(2 * x) - 1);
  }
  return true;
}

console.log(canPairAll(data.slice(1)) ? "YES" : "NO");
