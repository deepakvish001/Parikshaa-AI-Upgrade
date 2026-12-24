const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bigFalls(a, d) {
  const size = 1000001;
  const tree = new Int32Array(size + 1);
  let total = 0;
  for (let seen = 0; seen < a.length; seen++) {
    let small = 0;
    for (let x = Math.min(a[seen] + d + 1, size); x > 0; x &= x - 1) small += tree[x];
    total += seen - small;
    for (let x = a[seen] + 1; x <= size; x += x & -x) tree[x]++;
  }
  return total;
}

console.log(String(bigFalls(data.slice(2), data[1])));
