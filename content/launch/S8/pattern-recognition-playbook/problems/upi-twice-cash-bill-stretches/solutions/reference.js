const [n, modes] = require("fs").readFileSync(0, "utf8").split(/\s+/);

// Return the number of neat stretches. The count stays below 2^53.
function ratioStretches(modes) {
  const seen = new Map([[0, 1]]);
  let total = 0, pairs = 0, cards = 0, run = 0;
  for (const mode of modes) {
    if (mode === "K") {
      run++;
      cards += run;
    } else {
      run = 0;
      total += mode === "U" ? 1 : -2;
    }
    const before = seen.get(total) || 0;
    pairs += before;
    seen.set(total, before + 1);
  }
  return pairs - cards;
}

console.log(String(ratioStretches(modes)));
