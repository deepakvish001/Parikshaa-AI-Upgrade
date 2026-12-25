const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// box[i] is an array of the three sides of casket i. Return how many caskets stay on the shelf.
function casketsOnShelf(n, c, box) {
  const side = box.map((b) => [...b].sort((x, y) => x - y));
  const holders = side.map((a) => side.map((b, j) => [b, j]).filter(([b]) => a[0] < b[0] && a[1] < b[1] && a[2] < b[2]).map(([, j]) => j));
  const inside = side.map(() => []);
  const place = (i, seen) => {
    for (const j of holders[i]) {
      if (seen[j]) continue;
      seen[j] = true;
      if (inside[j].length < c) {
        inside[j].push(i);
        return true;
      }
      for (let k = 0; k < c; k++) {
        if (place(inside[j][k], seen)) {
          inside[j][k] = i;
          return true;
        }
      }
    }
    return false;
  };
  let shelf = n;
  for (let i = 0; i < n; i++) if (place(i, new Array(n).fill(false))) shelf--;
  return shelf;
}

const [n, c] = data;
const box = [];
for (let i = 0; i < n; i++) box.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(casketsOnShelf(n, c, box));
