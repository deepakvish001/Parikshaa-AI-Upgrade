const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const vals = data.slice(1, 1 + n).map(Number);
// In JavaScript, -3 % 2 is -1 too, so the odd test is "!== 0". |x| <= 10^9, so x - y is exact.
vals.sort((x, y) => {
  const ox = x % 2 !== 0, oy = y % 2 !== 0;
  if (ox !== oy) return ox ? 1 : -1;
  return ox ? y - x : x - y;
});
process.stdout.write(vals.join(" ") + "\n");
