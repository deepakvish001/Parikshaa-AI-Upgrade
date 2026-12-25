const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the sum of a * b over all dishes. Dishes not listed are 0.
function sparseDot(aDish, aValue, bDish, bValue) {
  if (aDish.length > bDish.length) return sparseDot(bDish, bValue, aDish, aValue);
  const other = new Map();
  for (let i = 0; i < bDish.length; i++) other.set(bDish[i], bValue[i]);
  let total = 0;
  for (let i = 0; i < aDish.length; i++) total += aValue[i] * (other.get(aDish[i]) || 0);
  return total;
}

const [, p, q] = data;
const aDish = [], aValue = [], bDish = [], bValue = [];
let at = 3;
for (let i = 0; i < p; i++) { aDish.push(data[at++]); aValue.push(data[at++]); }
for (let i = 0; i < q; i++) { bDish.push(data[at++]); bValue.push(data[at++]); }
console.log(String(sparseDot(aDish, aValue, bDish, bValue)));
