const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return (as a BigInt) how many houses are as far from (ax, ay) as from (bx, by).
function tiedHouses(w, h, ax, ay, bx, by) {
  if (Math.abs(ax - bx) < Math.abs(ay - by)) {
    [w, h] = [h, w];
    [ax, ay, bx, by] = [ay, ax, by, bx];
  }
  if (ax > bx) [ax, ay, bx, by] = [bx, by, ax, ay];
  if (ay > by) [ay, by] = [h - ay, h - by];
  const dx = bx - ax;
  const dy = by - ay;
  if ((dx - dy) % 2 !== 0) return 0n;
  if (dy === 0) return BigInt(h + 1);
  const low = BigInt(ay + 1);
  const high = BigInt(h - by + 1);
  if (dx === dy) return BigInt(dx - 1) + BigInt(ax + 1) * high + BigInt(w - bx + 1) * low;
  return BigInt(dy - 1) + low + high;
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(String(tiedHouses(...data.slice(1 + 6 * i, 7 + 6 * i))));
console.log(out.join("\n"));
