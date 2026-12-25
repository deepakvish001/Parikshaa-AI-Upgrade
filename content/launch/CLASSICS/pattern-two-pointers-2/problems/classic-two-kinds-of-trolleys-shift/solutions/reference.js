const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function canShift(before, after) {
  const n = before.length;
  let i = 0;
  let j = 0;
  while (true) {
    while (i < n && before[i] === "_") i++;
    while (j < n && after[j] === "_") j++;
    if (i === n || j === n) return i === n && j === n;
    const kind = before[i];
    if (kind !== after[j] || (kind === "L" && i < j) || (kind === "R" && i > j)) return false;
    i++;
    j++;
  }
}

const out = [];
for (let k = 0; k < Number(data[0]); k++) out.push(canShift(data[2 * k + 1], data[2 * k + 2]) ? "YES" : "NO");
console.log(out.join("\n"));
