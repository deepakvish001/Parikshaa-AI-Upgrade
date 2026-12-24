const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstTake(n, sizes) {
  const one = new Int32Array(n + 1);
  const two = new Int32Array(n + 1);
  for (let r = 1; r <= n; r++) {
    for (const x of sizes) {
      if (x > r) break;
      const a = one[r - x];
      const b = two[r - x];
      if (a === 0 || (b === 0 && a === x)) {
        if (one[r] === 0) one[r] = x;
        else {
          two[r] = x;
          break;
        }
      }
    }
  }
  return one[n];
}

console.log(firstTake(data[0], data.slice(2, 2 + data[1])));
