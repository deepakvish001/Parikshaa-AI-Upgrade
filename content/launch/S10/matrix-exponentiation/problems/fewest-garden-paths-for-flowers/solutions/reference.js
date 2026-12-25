const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const NONE = -1e18;

function join(row, matrix, cap) {
  const k = row.length;
  const out = new Array(k).fill(NONE);
  for (let m = 0; m < k; m++) {
    if (row[m] < 0) continue;
    for (let c = 0; c < k; c++) {
      if (matrix[m][c] >= 0) out[c] = Math.max(out[c], Math.min(cap, row[m] + matrix[m][c]));
    }
  }
  return out;
}

// paths holds [u, v, w] with plots numbered from 1. The answer can be a BigInt.
function fewestPaths(k, paths, target) {
  let step = Array.from({ length: k }, () => new Array(k).fill(NONE));
  for (const [u, v, w] of paths) step[u - 1][v - 1] = Math.max(step[u - 1][v - 1], Math.min(w, target));
  const levels = [];
  for (let level = 0; level < 57; level++) {
    levels.push(step);
    step = step.map((row) => join(row, levels[level], target));
  }
  let row = new Array(k).fill(NONE);
  row[0] = 0;
  let walked = 0n;
  for (let j = 56; j >= 0; j--) {
    const longer = join(row, levels[j], target);
    if (Math.max(...longer) < target) {
      row = longer;
      walked += 1n << BigInt(j);
    }
  }
  return walked === (1n << 57n) - 1n ? -1n : walked + 1n;
}

const [k, m, target] = data;
const paths = Array.from({ length: m }, (_, i) => data.slice(3 + 3 * i, 6 + 3 * i));
console.log(String(fewestPaths(k, paths, target)));
