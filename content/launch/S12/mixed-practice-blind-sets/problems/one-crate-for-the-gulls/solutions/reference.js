const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of runs whose total mod m equals the remainder of one of their crates.
function fairLots(m, a) {
  const seen = new Array(m).fill(0);
  seen[0] = 1;
  const saved = [];
  for (let u = 0; u < m; u++) saved.push(new Array(m).fill(0));
  let here = 0, total = 0;
  for (const weight of a) {
    const v = weight % m;
    saved[v] = seen.slice();
    here = (here + v) % m;
    for (let u = 0; u < m; u++) total += saved[u][(here - u + m) % m];
    seen[here]++;
  }
  return total;
}

console.log(String(fairLots(data[1], data.slice(2))));
