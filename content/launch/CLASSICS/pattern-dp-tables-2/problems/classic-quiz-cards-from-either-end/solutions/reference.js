const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cards is the row from left to right, mult[i] belongs to turn i. Return the largest total.
function bestScore(cards, mult) {
  const n = cards.length;
  const m = mult.length;
  const best = new Array(m + 1).fill(0);
  for (let turn = m - 1; turn >= 0; turn--) {
    const k = mult[turn];
    for (let left = 0; left <= turn; left++) {
      const right = n - 1 - (turn - left);
      best[left] = Math.max(k * cards[left] + best[left + 1], k * cards[right] + best[left]);
    }
  }
  return best[0];
}

const [n, m] = data;
console.log(String(bestScore(data.slice(2, 2 + n), data.slice(2 + n, 2 + n + m))));
