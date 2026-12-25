const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the drawing as an array of n strings of length m.
function layPlanks(n, m, k) {
  const g = Array.from({ length: n }, () => Array(m).fill("."));
  const flat = (row, left, width) => {
    for (let c = left; c < left + width; c++) g[row][c] = "-";
  };
  const standing = (col, top, height) => {
    for (let row = top; row < top + height; row++) g[row][col] = "|";
  };
  const r = n % k;
  const s = m % k;
  if (n < k) {
    for (let row = 0; row < n; row++) flat(row, 0, m - s);
  } else if (m < k) {
    for (let col = 0; col < m; col++) standing(col, 0, n - r);
  } else if (r === 0 || s === 0 || r + s <= k) {
    for (let col = 0; col < m; col++) standing(col, 0, n - r);
    for (let row = n - r; row < n; row++) flat(row, 0, m - s);
  } else {
    for (let i = 0; i < r; i++) {
      flat(i, 0, k);
      flat(k + i, s, k);
    }
    for (let j = 0; j < s; j++) {
      standing(k + j, 0, k);
      standing(j, r, k);
    }
    for (let col = 0; col < m; col++) standing(col, k + r, n - k - r);
    for (let row = 0; row < k + r; row++) flat(row, k + s, m - k - s);
  }
  return g.map((row) => row.join(""));
}

const out = [];
for (let i = 0; i < data[0]; i++) for (const row of layPlanks(data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i])) out.push(row);
console.log(out.join("\n"));
