const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// corridor i joins a[i] and b[i]. Return the mats of rooms 1..n.
function matCount(n, a, b) {
  const count = new Array(n).fill(0);
  for (let i = 0; i < a.length; i++) {
    count[a[i] - 1]++;
    count[b[i] - 1]++;
  }
  return count;
}

const n = data[0], m = data[1];
const a = [], b = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(matCount(n, a, b).join(" "));
