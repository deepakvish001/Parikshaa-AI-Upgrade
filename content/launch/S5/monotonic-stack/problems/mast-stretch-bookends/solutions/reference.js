const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// A stretch l..r is bookended when h[l] = h[r] = max(h[l..r]). Walk r from left to right with a stack
// of (height, count): heights strictly falling from bottom to top, count = how many masts of that height
// can still be a left end. The total stays below 2^53, so plain numbers are exact.
function bookendStretches(h) {
  const stH = [], stC = [];
  let total = 0;
  for (const x of h) {
    while (stH.length > 0 && stH[stH.length - 1] < x) {
      stH.pop();
      stC.pop();
    }
    if (stH.length > 0 && stH[stH.length - 1] === x) {
      stC[stC.length - 1]++;
    } else {
      stH.push(x);
      stC.push(1);
    }
    total += stC[stC.length - 1];
  }
  return total;
}

const n = data[0];
console.log(String(bookendStretches(data.slice(1, 1 + n))));
