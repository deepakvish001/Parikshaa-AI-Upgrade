const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of pairs i < j with score[i] - score[j] == k.
function countDrops(n, k, score) {
  const seen = new Map();
  let total = 0;
  for (let j = 0; j < n; j++) {
    total += seen.get(score[j] + k) || 0;
    seen.set(score[j], (seen.get(score[j]) || 0) + 1);
  }
  return total;
}

const n = data[0];
console.log(String(countDrops(n, data[1], data.slice(2, 2 + n))));
