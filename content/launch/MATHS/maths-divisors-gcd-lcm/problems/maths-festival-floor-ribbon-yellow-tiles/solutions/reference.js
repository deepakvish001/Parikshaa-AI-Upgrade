const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of yellow tiles the ribbon crosses on an n by m floor.
function yellowTiles(n, m) {
  let x = n, y = m;
  while (y) [x, y] = [y, x % y];
  const total = n / x + m / x;
  if (total % 2 === 0) return (x * total) / 2;
  return (x * (total - 1)) / 2;
}

const out = [];
for (let k = 0; k < data[0]; k++) out.push(yellowTiles(data[1 + 2 * k], data[2 + 2 * k]));
console.log(out.join("\n"));
