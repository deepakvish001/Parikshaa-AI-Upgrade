const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// dish[i] is the dish in box i. Return the sum of the lone counts of all blocks.
function loneTotal(dish) {
  const n = dish.length;
  const since = new Map(), odd = new Map();
  for (let i = 1; i <= n; i++) {
    const d = dish[i - 1];
    if (since.has(d)) {
      odd.set(d, (odd.get(d) || 0) + i - since.get(d));
      since.delete(d);
    } else since.set(d, i);
  }
  for (const [d, i] of since) odd.set(d, (odd.get(d) || 0) + n + 1 - i);
  let total = 0;
  for (const k of odd.values()) total += k * (n + 1 - k);
  return total;
}

console.log(String(loneTotal(data.slice(1))));
