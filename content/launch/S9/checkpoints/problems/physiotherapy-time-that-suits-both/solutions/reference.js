const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each period is [l, r]. Return [blocks, earliestStart].
function sharedSlots(k, a, b) {
  a.sort((x, y) => x[0] - y[0]);
  b.sort((x, y) => x[0] - y[0]);
  let i = 0;
  let j = 0;
  let blocks = 0;
  let earliest = -1;
  while (i < a.length && j < b.length) {
    const start = Math.max(a[i][0], b[j][0]);
    const end = Math.min(a[i][1], b[j][1]);
    if (end - start >= k) {
      blocks++;
      if (earliest < 0) earliest = start;
    }
    if (a[i][1] < b[j][1]) i++;
    else j++;
  }
  return [blocks, earliest];
}

const [n, m, k] = data;
const pairs = [];
for (let i = 3; i + 1 < data.length; i += 2) pairs.push([data[i], data[i + 1]]);
console.log(sharedSlots(k, pairs.slice(0, n), pairs.slice(n, n + m)).join(" "));
