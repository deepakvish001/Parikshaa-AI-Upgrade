const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of safe non-empty shelves.
function countShelves(m, cards) {
  const size = 1 << m;
  const once = new Int32Array(size);
  const twice = new Int32Array(size);
  for (const card of cards) {
    twice[card] |= once[card];
    once[card] = card;
  }
  for (let bit = 0; bit < m; bit++) {
    const step = 1 << bit;
    for (let s = 0; s < size; s++) {
      if (!(s & step)) continue;
      const t = s ^ step;
      twice[s] |= twice[t] | (once[s] & once[t]);
      once[s] |= once[t];
    }
  }
  let total = 0;
  for (let s = 1; s < size; s++) if (twice[s] === s) total++;
  return total;
}

console.log(countShelves(data[1], data.slice(2)));
