const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return [p, q]: the probability that a random pair can start a game.
function playChance(bat, ball) {
  let noBat = 0, noBall = 0, neither = 0;
  for (let i = 0; i < bat.length; i++) {
    if (bat[i] === "0") noBat++;
    if (ball[i] === "0") noBall++;
    if (bat[i] === "0" && ball[i] === "0") neither++;
  }
  const pairs = (k) => (k * (k - 1)) / 2;
  const total = pairs(bat.length);
  const good = total - pairs(noBat) - pairs(noBall) + pairs(neither);
  let x = good, y = total;
  while (y !== 0) [x, y] = [y, x % y];
  return [good / x, total / x];
}

console.log(playChance(data[1], data[2]).join(" "));
