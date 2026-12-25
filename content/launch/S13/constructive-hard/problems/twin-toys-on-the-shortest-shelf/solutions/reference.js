const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const SMALL = [
  [], [[1, 2]], [[1, 3], [4, 5]], [[1, 4], [3, 5], [6, 7]], [[1, 5], [2, 4], [3, 6], [7, 8]],
  [[1, 6], [2, 4], [3, 7], [5, 8], [9, 10]],
];

function allPairs(n) {
  if (n <= 5) return SMALL[n];
  const s = Math.floor((n + 1) / 4);
  const p = [];
  // pairs around one centre: (left, right), (left + 1, right - 1), ...
  const nest = (left, right, size) => {
    for (let i = 0; i < size; i++) p.push([left + i, right - i]);
  };
  if (n % 4 === 0) {
    nest(4 * s, 8 * s, 2 * s);
    nest(1, 4 * s - 2, s - 2);
    nest(s + 2, 3 * s - 1, s - 2);
    p.push([s - 1, 3 * s], [s, s + 1], [2 * s, 4 * s - 1], [2 * s + 1, 6 * s]);
  } else if (n % 4 === 1) {
    nest(4 * s + 2, 8 * s + 2, 2 * s);
    nest(1, 4 * s, s);
    nest(s + 3, 3 * s, s - 2);
    p.push([s + 1, s + 2], [2 * s + 1, 6 * s + 2], [2 * s + 2, 4 * s + 1]);
  } else if (n % 4 === 2) {
    nest(1, 4 * s + 1, 2 * s);
    nest(4 * s + 4, 8 * s + 3, s - 1);
    nest(5 * s + 3, 7 * s + 2, s - 1);
    p.push([2 * s + 1, 6 * s + 2], [4 * s + 2, 6 * s + 3], [4 * s + 3, 8 * s + 5], [7 * s + 3, 7 * s + 4]);
  } else {
    nest(4 * s + 1, 8 * s - 3, 2 * s - 2);
    nest(1, 4 * s - 2, s - 2);
    nest(s + 2, 3 * s - 1, s - 2);
    p.push([s - 1, 3 * s], [s, s + 1], [2 * s, 4 * s - 1], [2 * s + 1, 6 * s - 1], [4 * s, 8 * s - 1]);
  }
  return p;
}

// g[i] is the distance of pair i, for i = 1..n (g[0] is not used). Return the shelf.
function twinShelf(n, g) {
  const pairOf = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) pairOf[g[i]] = i;
  const shelf = new Array(n % 4 < 2 ? 2 * n : 2 * n + 1).fill(0);
  for (const [a, b] of allPairs(n)) {
    shelf[a - 1] = pairOf[b - a];
    shelf[b - 1] = pairOf[b - a];
  }
  return shelf;
}

const shelf = twinShelf(data[0], data);
console.log(shelf.length + "\n" + shelf.join(" "));
