const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countTriangles(lengths) {
  const a = Int32Array.from(lengths).sort();
  let total = 0;
  for (let k = a.length - 1; k >= 2; k--) {
    let i = 0, j = k - 1;
    while (i < j) {
      if (a[i] + a[j] > a[k]) {
        total += j - i;
        j--;
      } else {
        i++;
      }
    }
  }
  return total;
}

console.log(String(countTriangles(data.slice(1, data[0] + 1))));
