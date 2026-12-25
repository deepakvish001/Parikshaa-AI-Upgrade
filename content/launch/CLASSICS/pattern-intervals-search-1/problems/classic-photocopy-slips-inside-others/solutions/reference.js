const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// left[i], right[i] are the pages of one slip. Return [left, right] pairs that stay, by first page.
function keptSlips(left, right) {
  const slips = left.map((a, i) => [a, right[i]]);
  slips.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const kept = [];
  let far = 0;
  for (const slip of slips) {
    if (slip[1] > far) {
      kept.push(slip);
      far = slip[1];
    }
  }
  return kept;
}

const n = data[0];
const left = [];
const right = [];
for (let i = 0; i < n; i++) {
  left.push(data[2 * i + 1]);
  right.push(data[2 * i + 2]);
}
const kept = keptSlips(left, right);
console.log([kept.length, ...kept.map((s) => s.join(" "))].join("\n"));
