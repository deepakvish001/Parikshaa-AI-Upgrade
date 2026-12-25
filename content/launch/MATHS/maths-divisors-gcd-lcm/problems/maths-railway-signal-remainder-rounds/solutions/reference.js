const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs[i] is [a, b]. Returns [pair number (from 1), rounds].
function slowestPair(pairs) {
  let best = 0;
  let most = -1;
  pairs.forEach(([a, b], i) => {
    let x = Math.max(a, b);
    let y = Math.min(a, b);
    let rounds = 0;
    while (y !== 0) {
      [x, y] = [y, x % y];
      rounds++;
    }
    if (rounds > most) {
      most = rounds;
      best = i + 1;
    }
  });
  return [best, most];
}

const pairs = [];
for (let i = 0; i < data[0]; i++) pairs.push([data[2 * i + 1], data[2 * i + 2]]);
console.log(slowestPair(pairs).join(" "));
