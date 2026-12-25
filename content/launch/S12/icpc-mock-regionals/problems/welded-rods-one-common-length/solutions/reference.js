const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [smallest total cost, smallest L with that cost].
function bestLength(a, c) {
  let top = 0;
  let total = 0;
  for (const x of a) {
    top = Math.max(top, x);
    total += x;
  }
  const longer = new Int32Array(top);
  for (const x of a) longer[x - 1]++;
  for (let v = top - 2; v >= 0; v--) longer[v] += longer[v + 1];
  let best = Infinity;
  let length = 0;
  for (let L = 1; L <= top; L++) {
    let pieces = 0;
    for (let v = 0; v < top; v += L) pieces += longer[v];
    const cost = (L + c) * pieces - total;
    if (cost < best) {
      best = cost;
      length = L;
    }
  }
  return [best, length];
}

console.log(bestLength(data.slice(2), data[1]).join(" "));
