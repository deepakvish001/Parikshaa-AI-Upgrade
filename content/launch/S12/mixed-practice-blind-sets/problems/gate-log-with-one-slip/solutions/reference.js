const s = require("fs").readFileSync(0, "utf8").trim();

// s holds only 'O' and 'I'. Return the number of believable blocks.
function cleanStretches(s) {
  const n = s.length;
  let level = n + 3;
  const strict = new Array(2 * n + 8).fill(0);
  const loose = new Array(2 * n + 8).fill(0);
  strict[level] = loose[level] = 1;
  let total = 0;
  for (let i = 0; i < n; i++) {
    level += s[i] === "O" ? 1 : -1;
    strict[level + 1] = 0;
    loose[level + 3] = 0;
    total += strict[level] + strict[level - 2] + loose[level + 2];
    strict[level]++;
    loose[level]++;
  }
  return total;
}

console.log(String(cleanStretches(s)));
