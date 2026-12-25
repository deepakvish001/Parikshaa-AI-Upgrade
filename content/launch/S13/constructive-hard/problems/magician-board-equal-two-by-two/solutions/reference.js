const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const ORDER = [0, 1, 3, 2];

// which base line stands at each place, so that line `have` stands at `want`
function arrange(size, want, have) {
  const line = Array.from({ length: size }, (_, i) => i ^ ((want ^ have) & 1));
  const other = line.indexOf(have);
  [line[want], line[other]] = [line[other], line[want]];
  return line;
}

// r and c start at 1. Return the board as an array of n rows.
function magicBoard(n, m, r, c, x) {
  if (m % 4 !== 0) {
    const turned = magicBoard(m, n, c, r, x);
    return Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => turned[j][i]));
  }
  const half = (n * m) / 2;
  const big = x > half;
  const far = big ? x - half - 1 : half - x;
  let col = far % m;
  col = col - (col % 4) + ORDER[col % 4];
  const row = Math.floor(far / m) * 2 + (big ? col % 2 : 1 - (col % 2));
  const rows = arrange(n, r - 1, row);
  const cols = arrange(m, c - 1, col);
  return rows.map((a) =>
    cols.map((b) => {
      const d = (a >> 1) * m + b - (b % 4) + ORDER[b % 4];
      return (a + b) % 2 === 0 ? half + d + 1 : half - d;
    })
  );
}

const [n, m, r, c, x] = data;
console.log(magicBoard(n, m, r, c, x).map((row) => row.join(" ")).join("\n"));
