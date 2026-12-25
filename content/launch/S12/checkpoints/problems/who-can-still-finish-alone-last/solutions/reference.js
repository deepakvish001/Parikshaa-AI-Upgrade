const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function possibleLast(n, u, v) {
  const order = Float64Array.from(v).sort();
  let total = 0, k = 0, prefix = 0;
  for (let i = 0; i < n; i++) {
    const x = order[i];
    while (k < n && order[k] <= x) {
      prefix += order[k];
      k++;
    }
    if (k * (x + 1) - prefix - 1 <= u) total++;
  }
  return total;
}

console.log(possibleLast(data[0], data[1], data.slice(2)));
