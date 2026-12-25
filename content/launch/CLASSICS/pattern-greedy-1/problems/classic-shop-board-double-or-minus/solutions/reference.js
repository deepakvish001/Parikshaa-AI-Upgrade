const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The board shows x and must show y. Return the fewest presses.
function fewestPresses(x, y) {
  let presses = 0;
  while (y > x) {
    y = y % 2 === 0 ? y / 2 : y + 1;
    presses++;
  }
  return presses + x - y;
}

console.log(String(fewestPresses(data[0], data[1])));
