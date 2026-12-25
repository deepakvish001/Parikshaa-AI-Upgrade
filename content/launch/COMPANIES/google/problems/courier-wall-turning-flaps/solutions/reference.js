const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// flap[i * c + j] is the list of the box in row i, column j (from 0). Return c counts.
function parcelsAtBottom(r, c, top, flap) {
  let now = top.slice();
  for (let i = 0; i < r; i++) {
    const below = new Array(c).fill(0);
    for (let j = 0; j < c; j++) {
      const x = now[j];
      if (x === 0) continue;
      const ways = flap[i * c + j];
      const len = ways.length;
      for (let k = 0; k < len; k++) {
        let to = j;
        if (ways[k] === "L" && j > 0) to = j - 1;
        else if (ways[k] === "R" && j < c - 1) to = j + 1;
        below[to] += Math.floor(x / len) + (k < x % len ? 1 : 0);
      }
    }
    now = below;
  }
  return now;
}

const r = Number(data[0]);
const c = Number(data[1]);
const top = data.slice(2, 2 + c).map(Number);
const flap = data.slice(2 + c);
console.log(parcelsAtBottom(r, c, top, flap).join(" "));
