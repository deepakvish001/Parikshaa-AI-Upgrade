const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [smallest gap, kind], or [-1, -1].
function closestTwins(t) {
  const last = new Map();
  let gap = -1, kind = -1;
  for (let i = 0; i < t.length; i++) {
    const x = t[i];
    if (last.has(x) && (gap === -1 || i - last.get(x) < gap)) {
      gap = i - last.get(x);
      kind = x;
    }
    last.set(x, i);
  }
  return [gap, kind];
}

console.log(closestTwins(data.slice(1)).join(" "));
