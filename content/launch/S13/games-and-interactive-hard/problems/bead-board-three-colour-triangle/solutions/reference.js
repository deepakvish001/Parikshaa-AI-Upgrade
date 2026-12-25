const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const board = data.slice(1);
let asked = 0;

// the colour of the bead in row r, column c
function ask(r, c) {
  if (asked === 3 * board.length + 10) {
    console.log("Too many questions");
    process.exit(0);
  }
  asked++;
  return board[r - 1][c - 1];
}

// Return [r, c, t]. Call ask(r, c) at most 3n + 10 times.
function findTriangle(n) {
  const seen = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(""));
  const colour = (r, c) => seen[r][c] || (seen[r][c] = ask(r, c));
  // is the number of red-green threads on this straight line odd?
  const doors = (r1, c1, r2, c2) => {
    if (r1 === 1 && r2 === 1) return colour(r1, c1) !== colour(r2, c2);
    if ((r1 === n && r2 === n) || (c1 === 1 && c2 === 1) || (c1 === n && c2 === n)) return false;
    let odd = false;
    while (r1 !== r2 || c1 !== c2) {
      const now = colour(r1, c1);
      if (r1 < r2) r1++;
      else c1++;
      const then = colour(r1, c1);
      if (now !== then && now !== "B" && then !== "B") odd = !odd;
    }
    return odd;
  };
  const oddRim = ([top, left, bottom, right]) => {
    const rows = doors(top, left, top, right) !== doors(bottom, left, bottom, right);
    return rows !== (doors(top, left, bottom, left) !== doors(top, right, bottom, right));
  };
  let part = [1, 1, n, n];
  while (Math.max(part[2] - part[0], part[3] - part[1]) > 1) {
    const one = part.slice(), two = part.slice();
    if (part[3] - part[1] >= part[2] - part[0]) one[3] = two[1] = (part[1] + part[3]) >> 1;
    else one[2] = two[0] = (part[0] + part[2]) >> 1;
    part = oddRim(one) ? one : two;
  }
  const [r, c] = part;
  const three = new Set([colour(r, c), colour(r, c + 1), colour(r + 1, c + 1)]);
  return [r, c, three.size === 3 ? 1 : 2];
}

console.log(findTriangle(Number(data[0])).join(" "));
