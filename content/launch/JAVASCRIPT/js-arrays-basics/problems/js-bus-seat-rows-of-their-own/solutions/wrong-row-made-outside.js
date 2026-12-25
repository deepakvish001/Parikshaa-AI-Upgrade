function makeSeats(rows, cols) {
  const row = new Array(cols).fill(".");
  return Array.from({ length: rows }, () => row);
}

const t = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const rows = Number(t[0]), cols = Number(t[1]), q = Number(t[2]);
const chart = makeSeats(rows, cols);
const out = [];
for (let i = 0; i < q; i++) {
  const r = Number(t[3 + 3 * i]) - 1, c = Number(t[4 + 3 * i]) - 1;
  if (chart[r][c] === ".") {
    chart[r][c] = t[5 + 3 * i];
    out.push("ok");
  } else out.push("taken");
}
for (const row of chart) out.push(row.join(""));
console.log(out.join("\n"));
