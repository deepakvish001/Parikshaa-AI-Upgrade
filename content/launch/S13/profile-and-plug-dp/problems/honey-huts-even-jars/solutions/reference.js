const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// -1 in right or down: no road can be built there. Return the smallest price or -1.
function roadCost(n, m, jars, right, down) {
  const far = 1e15;
  const size = 1 << m;
  // bit j: a road crosses the border in column j; closed / opened: no road / a road comes from the left hut
  const closed = new Float64Array(size).fill(far);
  const opened = new Float64Array(size);
  closed[0] = 0;
  for (let i = 0; i < n; i++) {
    opened.fill(far);
    for (let j = 0; j < m; j++) {
      const odd = jars[i][j] % 2;
      const r = j + 1 < m && right[i][j] >= 0 ? right[i][j] : far;
      const d = i + 1 < n && down[i][j] >= 0 ? down[i][j] : far;
      const bit = 1 << j;
      for (let a = 0; a < size; a++) {
        if (a & bit) continue;
        const b = a | bit;
        let same = Math.min(closed[a], opened[b]);
        let other = Math.min(closed[b], opened[a]);
        if (odd) [same, other] = [other, same];
        closed[a] = same;
        opened[b] = same + r + d;
        opened[a] = other + r;
        closed[b] = other + d;
      }
    }
  }
  return closed[0] < far ? closed[0] : -1;
}

const [n, m] = data;
let at = 2;
const read = (rows, width) => Array.from({ length: rows }, () => data.slice(at, (at += width)));
const jars = read(n, m);
const right = read(n, m - 1);
const down = read(n - 1, m);
console.log(String(roadCost(n, m, jars, right, down)));
