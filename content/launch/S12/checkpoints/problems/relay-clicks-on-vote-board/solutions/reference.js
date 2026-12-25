const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of bar changes while the board counts from a up to b.
function boardClicks(a, b) {
  const step = [4, 5, 2, 3, 3, 1, 5, 4, 1, 2];
  const upTo = (m) => {
    let total = 0;
    for (let place = 1; place <= m; place *= 10) {
      const moves = Math.floor(m / place);
      total += Math.floor(moves / 10) * 30;
      for (let d = 0; d < moves % 10; d++) total += step[d];
      if (place > 1) total -= step[0] - 2;
    }
    return total;
  };
  return upTo(b) - upTo(a);
}

console.log(boardClicks(data[0], data[1]));
