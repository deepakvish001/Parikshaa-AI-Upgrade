const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return null when the last island cannot be reached.
function mostPearls(pearl) {
  const n = pearl.length;
  const best = new Array(n).fill(null);
  best[0] = pearl[0];
  for (let i = 1; i < n; i++) {
    let before = null;
    for (const j of [i - 2, i - 3])
      if (j >= 0 && best[j] !== null && (before === null || best[j] > before)) before = best[j];
    if (before !== null) best[i] = before + pearl[i];
  }
  return best[n - 1];
}

const total = mostPearls(data.slice(1));
console.log(total === null ? "NO" : String(total));
