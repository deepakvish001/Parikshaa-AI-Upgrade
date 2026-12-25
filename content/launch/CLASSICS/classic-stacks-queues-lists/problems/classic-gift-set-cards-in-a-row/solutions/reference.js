const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cards holds n numbers. Return true if they split into packs of k in a row.
function canPack(n, k, cards) {
  if (n % k) return false;
  const count = new Map();
  for (const card of cards) count.set(card, (count.get(card) || 0) + 1);
  const order = [...count.keys()].sort((a, b) => a - b);
  for (const low of order) {
    const copies = count.get(low);
    if (copies === 0) continue;
    for (let value = low; value < low + k; value++) {
      const left = count.get(value) || 0;
      if (left < copies) return false;
      count.set(value, left - copies);
    }
  }
  return true;
}

const [n, k] = data;
console.log(canPack(n, k, data.slice(2, 2 + n)) ? "YES" : "NO");
