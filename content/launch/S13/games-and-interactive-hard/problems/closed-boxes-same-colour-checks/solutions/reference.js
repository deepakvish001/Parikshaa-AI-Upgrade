const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const limit = Number(data[1]);
const hidden = data[2];
let asked = 0;

function ask(i, j) {
  if (++asked > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  return hidden[i - 1] === hidden[j - 1];
}

// Return a box of the more frequent colour, or 0. Use ask(i, j) at most q times.
function majorityBox(n, q) {
  const piles = []; // [one box of the pile, size], sizes go down
  for (let box = 1; box <= n; box++) {
    let size = 1;
    while (piles.length > 0 && piles[piles.length - 1][1] === size) {
      const [other] = piles.pop();
      if (!ask(other, box)) {
        size = 0;
        break;
      }
      size *= 2;
    }
    if (size > 0) piles.push([box, size]);
  }
  return piles.length === 0 ? 0 : piles[0][0];
}

console.log(majorityBox(n, limit));
