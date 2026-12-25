const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function lay(left) {
  let total = 0;
  for (let i = 0; i < left.length; i++) {
    if (left[i] === 0) continue;
    left[i]--;
    total += 1 + lay(left);
    left[i]++;
  }
  return total;
}

// Return how many different non-empty words the tiles can lay.
function countWords(tiles) {
  const count = new Map();
  for (const c of tiles) count.set(c, (count.get(c) || 0) + 1);
  return lay([...count.values()]);
}

console.log(data.slice(1).map(countWords).join("\n"));
