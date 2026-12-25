const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// towers[i] = [x, y, r]. Return the number of possible crossings (a BigInt is fine).
function countSpots(towers) {
  const sides = [0, 1, 2, 3].map(() => ({ first: -1e15, second: -1e15, who: -1 }));
  const add = (s, value, i) => {
    const side = sides[s];
    if (value > side.first) { side.second = side.first; side.first = value; side.who = i; }
    else if (value > side.second) side.second = value;
  };
  towers.forEach(([x, y, r], i) => {
    add(0, x + y - r, i); add(1, -x - y - r, i);
    add(2, x - y - r, i); add(3, y - x - r, i);
  });
  const crossings = (skip) => {
    const [a, p, c, q] = sides.map((side) => (skip === side.who ? side.second : side.first));
    const b = -p, d = -q;
    if (a > b || c > d) return 0n;
    const eu = Math.floor(b / 2) - Math.floor((a - 1) / 2);
    const ev = Math.floor(d / 2) - Math.floor((c - 1) / 2);
    return BigInt(eu) * BigInt(ev) + BigInt(b - a + 1 - eu) * BigInt(d - c + 1 - ev);
  };
  const everyone = crossings(-1);
  let total = everyone;
  const special = new Set(sides.map((side) => side.who));
  for (const i of special) total += crossings(i) - everyone;
  return total;
}

const towers = [];
for (let i = 0; i < data[0]; i++) towers.push([data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]]);
console.log(String(countSpots(towers)));
