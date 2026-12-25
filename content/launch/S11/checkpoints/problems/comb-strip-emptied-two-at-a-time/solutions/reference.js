const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function dropsToAdd(n, a) {
  let sips = 0;
  let last = 0;
  let total = 0;
  for (let i = 0; i + 1 < n; i++) {
    last = Math.max(0, a[i] - last);
    sips += last;
  }
  if (a[n - 1] > last) sips += a[n - 1] - last;
  for (const v of a) total += v;
  return 2 * sips - total;
}

const n = data[0];
console.log(String(dropsToAdd(n, data.slice(1))));
