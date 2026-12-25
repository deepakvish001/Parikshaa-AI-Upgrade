const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalDifference(n, m, w, kit) {
  let total = 0;
  for (let b = 0; b < m; b++) {
    let c = 0;
    for (const x of kit) c += (x >> b) & 1;
    total += w[b] * c * (n - c);
  }
  return total;
}

const [n, m] = data;
console.log(totalDifference(n, m, data.slice(2, 2 + m), data.slice(2 + m)));
