const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roll[i], left[i] and right[i] belong to student i; 0 means no junior. Return the fewest swaps.
function fewestSwaps(n, roll, left, right) {
  let swaps = 0;
  let level = [1];
  while (level.length) {
    const row = level.map((v) => roll[v]);
    const order = row.map((_, i) => i).sort((a, b) => row[a] - row[b]);
    const seen = new Uint8Array(row.length);
    for (let start = 0; start < row.length; start++) {
      if (seen[start]) continue;
      let at = start;
      let length = 0;
      while (!seen[at]) {
        seen[at] = 1;
        at = order[at];
        length++;
      }
      swaps += length - 1;
    }
    const below = [];
    for (const v of level) {
      if (left[v]) below.push(left[v]);
      if (right[v]) below.push(right[v]);
    }
    level = below;
  }
  return swaps;
}

const n = data[0];
const roll = [0, ...data.slice(1, n + 1)];
const left = [0];
const right = [0];
for (let i = 0; i < n; i++) {
  left.push(data[n + 1 + 2 * i]);
  right.push(data[n + 2 + 2 * i]);
}
console.log(fewestSwaps(n, roll, left, right));
