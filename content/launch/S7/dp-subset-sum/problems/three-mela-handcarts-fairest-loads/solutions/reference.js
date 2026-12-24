const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest (heaviest - lightest) over all loadings of three carts.
function smallestSpread(n, w) {
  const total = w.reduce((a, b) => a + b, 0);
  const can = [];
  for (let a = 0; a <= total; a++) can.push(new Uint8Array(total + 1));
  can[0][0] = 1;
  let seen = 0;
  for (const x of w) {
    seen += x;
    for (let a = seen; a >= 0; a--) {
      for (let b = seen - a; b >= 0; b--) {
        if ((a >= x && can[a - x][b]) || (b >= x && can[a][b - x])) can[a][b] = 1;
      }
    }
  }
  let best = total;
  for (let a = 0; a <= total; a++) {
    for (let b = 0; a + b <= total; b++) {
      if (!can[a][b]) continue;
      const c = total - a - b;
      best = Math.min(best, Math.max(a, b, c) - Math.min(a, b, c));
    }
  }
  return best;
}

console.log(smallestSpread(data[0], data.slice(1)));
