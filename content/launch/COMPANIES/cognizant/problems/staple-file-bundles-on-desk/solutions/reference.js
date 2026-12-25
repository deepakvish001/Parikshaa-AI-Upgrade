const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the bundle sizes from bottom to top after all files have arrived.
function finalPile(c, p) {
  const pile = [];
  for (const pages of p) {
    let top = pages;
    while (pile.length && pile[pile.length - 1] <= top && pile[pile.length - 1] + top <= c) {
      top += pile.pop();
    }
    pile.push(top);
  }
  return pile;
}

const n = data[0];
const c = data[1];
const pile = finalPile(c, data.slice(2, 2 + n));
console.log(pile.length);
console.log(pile.join(" "));
