const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest total strength of a set of herbs whose OR of codes is at most L.
function bestStrength(L, code, strength) {
  let best = 0;
  for (let b = -1; b < 30; b++) {
    if (b >= 0 && ((L >> b) & 1) === 0) continue;
    const mask = b < 0 ? L : (L ^ (1 << b)) | ((1 << b) - 1);
    let total = 0;
    for (let i = 0; i < code.length; i++) if ((code[i] | mask) === mask) total += strength[i];
    best = Math.max(best, total);
  }
  return best;
}

const n = data[0];
console.log(String(bestStrength(data[1], data.slice(2, 2 + n), data.slice(2 + n))));
