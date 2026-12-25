const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of pairs that follow both rules.
function countRoomPairs(k, m, a) {
  const seen = new Map();
  let total = 0;
  for (const x of a) {
    const want = ((k - (x % k)) % k) + "," + (x % m);
    total += seen.get(want) || 0;
    const own = (x % k) + "," + (x % m);
    seen.set(own, (seen.get(own) || 0) + 1);
  }
  return total;
}

const [n, k, m] = data;
console.log(String(countRoomPairs(k, m, data.slice(3, 3 + n))));
