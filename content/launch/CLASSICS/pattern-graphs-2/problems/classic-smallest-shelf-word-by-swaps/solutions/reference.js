const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// pairs holds [a, b], places counted from 1. Return the smallest word.
function smallestShelf(s, pairs) {
  const n = s.length;
  const parent = new Int32Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;
  const root = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [a, b] of pairs) parent[root(a - 1)] = root(b - 1);
  const have = new Int32Array(n * 26);
  for (let i = 0; i < n; i++) have[root(i) * 26 + s.charCodeAt(i) - 97]++;
  const nextLetter = new Int32Array(n);
  const word = new Array(n);
  for (let i = 0; i < n; i++) {
    const r = root(i);
    while (have[r * 26 + nextLetter[r]] === 0) nextLetter[r]++;
    word[i] = String.fromCharCode(97 + nextLetter[r]);
    have[r * 26 + nextLetter[r]]--;
  }
  return word.join("");
}

const s = data[0];
const m = Number(data[1]);
const pairs = [];
for (let i = 0; i < m; i++) pairs.push([Number(data[2 + 2 * i]), Number(data[3 + 2 * i])]);
console.log(smallestShelf(s, pairs));
