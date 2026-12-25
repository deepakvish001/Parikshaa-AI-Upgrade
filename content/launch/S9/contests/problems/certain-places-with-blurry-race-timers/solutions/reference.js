const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function certainPlaces(n, t, e) {
  const ranges = t.map((v, i) => [v - e[i], v + e[i]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let count = 0;
  let reach = -1e9;
  for (let i = 0; i < n; i++) {
    const [left, right] = ranges[i];
    if (reach < left && (i + 1 === n || ranges[i + 1][0] > right)) count++;
    reach = Math.max(reach, right);
  }
  return count;
}

const n = data[0];
const t = [];
const e = [];
for (let i = 0; i < n; i++) {
  t.push(data[2 * i + 1]);
  e.push(data[2 * i + 2]);
}
console.log(certainPlaces(n, t, e));
