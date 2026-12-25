const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function weight(code, salt) {
  let z = (Math.imul(code, 0x9e3779b1) + salt) | 0;
  z = Math.imul(z ^ (z >>> 16), 0x85ebca6b);
  z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35);
  return (z ^ (z >>> 16)) | 0;
}

// Return the number of stretches where both lists hold the same codes the same number of times.
function matchingStretches(n, ordered, given) {
  const seen = new Map([["0,0", 1]]);
  let a = 0, b = 0, total = 0;
  for (let i = 0; i < n; i++) {
    a = (a + weight(given[i], 12345) - weight(ordered[i], 12345)) | 0;
    b = (b + weight(given[i], 987654321) - weight(ordered[i], 987654321)) | 0;
    const key = a + "," + b;
    const earlier = seen.get(key) || 0;
    total += earlier;
    seen.set(key, earlier + 1);
  }
  return total;
}

const n = data[0];
console.log(String(matchingStretches(n, data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1))));
