const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// shelf[i] is the box in place i (1-based, 0 = empty). Return the places to pick from, in order.
function tidyShelf(n, shelf) {
  const pos = new Int32Array(n);
  for (let i = 1; i <= n; i++) pos[shelf[i]] = i;
  const moves = [];
  let gap = pos[0];
  const take = (place) => {
    const box = shelf[place];
    moves.push(place);
    shelf[gap] = box;
    pos[box] = gap;
    shelf[place] = 0;
    gap = place;
  };
  while (gap !== n) take(pos[gap]);
  for (let i = 1; i < n; i++) {
    if (shelf[i] !== i) {
      take(i);
      while (gap !== n) take(pos[gap]);
    }
  }
  return moves;
}

const n = data[0];
const moves = tidyShelf(n, [0, ...data.slice(1)]);
console.log(moves.length);
if (moves.length > 0) console.log(moves.join(" "));
