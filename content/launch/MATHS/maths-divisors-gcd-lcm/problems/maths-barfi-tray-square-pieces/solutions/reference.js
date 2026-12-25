const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Returns [number of squares, side of the last square].
function cutTray(a, b) {
  let total = 0;
  while (b !== 0) {
    total += Math.floor(a / b);
    [a, b] = [b, a % b];
  }
  return [total, a];
}

console.log(cutTray(data[0], data[1]).join(" "));
