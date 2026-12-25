const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest number of picked matches.
function longestChain(scores, d) {
  const length = new Map();
  let best = 0;
  for (const x of scores) {
    const now = (length.get(x - d) || 0) + 1;
    length.set(x, now);
    if (now > best) best = now;
  }
  return best;
}

console.log(longestChain(data.slice(2), data[1]));
