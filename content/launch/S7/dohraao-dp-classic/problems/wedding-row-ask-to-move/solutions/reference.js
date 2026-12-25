const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestToMove(a) {
  const n = a.length;
  const keep = new Int32Array(n);
  let top = 0;
  for (let i = 0; i < n; i++) {
    keep[i] = 1;
    for (let j = 0; j < i; j++)
      if (a[j] <= a[i] && keep[j] + 1 > keep[i]) keep[i] = keep[j] + 1;
    if (keep[i] > top) top = keep[i];
  }
  return n - top;
}

console.log(fewestToMove(data.slice(1)));
