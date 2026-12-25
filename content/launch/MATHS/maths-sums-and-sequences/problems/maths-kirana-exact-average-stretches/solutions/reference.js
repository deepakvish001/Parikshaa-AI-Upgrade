const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return how many stretches of a have average exactly p/q.
function countStretches(p, q, a) {
  const seen = new Map([[0, 1]]);
  let key = 0;
  let found = 0;
  for (const x of a) {
    key += q * x - p;
    const before = seen.get(key) || 0;
    found += before;
    seen.set(key, before + 1);
  }
  return found;
}

console.log(String(countStretches(data[1], data[2], data.slice(3))));
