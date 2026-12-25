const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return a string of 'L' and 'R' for the weights 1, 3, ..., 2n-1, or "-1".
function splitWeights(n, d) {
  const total = n * n;
  if (Math.abs(d) > total || (total + d) % 2 !== 0) return "-1";
  let left = (total + d) / 2;
  if (left === 2 || left === total - 2) return "-1";
  const pans = new Array(n).fill("R");
  for (let i = n - 1; i >= 0; i--) {
    const w = 2 * i + 1;
    if (w <= left && left - w !== 2) {
      pans[i] = "L";
      left -= w;
    }
  }
  return pans.join("");
}

const lines = [];
for (let c = 0; c < data[0]; c++) lines.push(splitWeights(data[2 * c + 1], data[2 * c + 2]));
console.log(lines.join("\n"));
