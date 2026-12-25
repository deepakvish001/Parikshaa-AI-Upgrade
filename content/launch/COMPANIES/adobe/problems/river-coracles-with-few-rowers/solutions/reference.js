const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rows[i] is 1 if person i can row. Return the number of coracles, or -1.
function fewestCoracles(weight, rows, limit) {
  const rowers = weight.filter((_, i) => rows[i] === 1).sort((x, y) => x - y);
  const others = weight.filter((_, i) => rows[i] === 0).sort((x, y) => y - x);
  const fit = [];
  let j = 0;
  for (const w of others) {
    while (j < rowers.length && rowers[j] + w <= limit) fit.push(rowers[j++]);
    if (!fit.length) return -1;
    fit.pop();
  }
  while (j < rowers.length) fit.push(rowers[j++]);
  let low = 0, high = fit.length - 1, pairs = 0;
  while (low < high) {
    if (fit[low] + fit[high] <= limit) {
      pairs++;
      low++;
    }
    high--;
  }
  return weight.length - others.length - pairs;
}

const [n, limit] = data;
console.log(fewestCoracles(data.slice(2, 2 + n), data.slice(2 + n), limit));
