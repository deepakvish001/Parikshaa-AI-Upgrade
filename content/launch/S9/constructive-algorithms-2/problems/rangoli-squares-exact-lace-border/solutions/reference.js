const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the squares as [row, column], or [] when it cannot be done.
function rangoliShape(k, p) {
  const half = Math.floor(p / 2);
  if (p % 2 === 1 || half > k + 1) return [];
  let rows = 1;
  while (rows < half && rows * (half - rows) < k) rows++;
  if (rows >= half) return [];
  const cols = half - rows;
  const cells = [];
  for (let c = 1; c <= cols; c++) cells.push([1, c]);
  for (let r = 2; r <= rows; r++) cells.push([r, 1]);
  let r = 2;
  let c = 2;
  while (cells.length < k) {
    cells.push([r, c]);
    c++;
    if (c > cols) {
      r++;
      c = 2;
    }
  }
  return cells;
}

const [k, p] = data;
const cells = rangoliShape(k, p);
if (cells.length === 0) console.log("NO");
else console.log("YES\n" + cells.map((c) => c.join(" ")).join("\n"));
