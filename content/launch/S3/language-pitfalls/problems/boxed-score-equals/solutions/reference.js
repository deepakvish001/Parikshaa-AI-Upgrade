// JavaScript strings and numbers are primitive values, so === compares contents here.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let sameName = 0;
let samePoints = 0;
let sameBoth = 0;
for (let i = 0; i < n; i++) {
  const nameA = data[1 + 2 * i];
  const ptsA = Number(data[2 + 2 * i]);
  const nameB = data[1 + 2 * n + 2 * i];
  const ptsB = Number(data[2 + 2 * n + 2 * i]);
  const nameEq = nameA === nameB;
  const ptsEq = ptsA === ptsB;
  if (nameEq) sameName++;
  if (ptsEq) samePoints++;
  if (nameEq && ptsEq) sameBoth++;
}
process.stdout.write(`${sameName} ${samePoints} ${sameBoth}\n`);
