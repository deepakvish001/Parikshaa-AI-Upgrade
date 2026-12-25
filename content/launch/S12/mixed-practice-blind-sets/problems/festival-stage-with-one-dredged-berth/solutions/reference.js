const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest (length * second smallest depth) over runs of 2 or more berths.
function biggestStage(d) {
  const n = d.length;
  const before = [], after = [];
  for (let i = 0; i < n + 2; i++) {
    before.push(Math.max(0, i - 1));
    after.push(Math.min(n + 1, i + 1));
  }
  const order = d.map((v, i) => i + 1).sort((p, q) => d[q - 1] - d[p - 1] || q - p);
  let best = 0;
  for (const i of order) {
    const left = before[i], right = after[i];
    const wide = Math.max(right - before[left], after[right] - left) - 1;
    if (wide >= 2 && wide * d[i - 1] > best) best = wide * d[i - 1];
    after[left] = right;
    before[right] = left;
  }
  return best;
}

console.log(String(biggestStage(data.slice(1))));
