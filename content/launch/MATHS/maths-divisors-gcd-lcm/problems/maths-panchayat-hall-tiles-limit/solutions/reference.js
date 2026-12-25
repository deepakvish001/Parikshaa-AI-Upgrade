const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Returns [side of the tile, number of tiles].
function fewestTiles(a, b, m) {
  let g = a;
  let rest = b;
  while (rest !== 0) [g, rest] = [rest, g % rest];
  let side = 1;
  for (let d = 1; d * d <= g; d++) {
    if (g % d !== 0) continue;
    for (const s of [d, g / d]) if (s <= m && s > side) side = s;
  }
  return [side, (a / side) * (b / side)];
}

console.log(fewestTiles(data[0], data[1], data[2]).join(" "));
