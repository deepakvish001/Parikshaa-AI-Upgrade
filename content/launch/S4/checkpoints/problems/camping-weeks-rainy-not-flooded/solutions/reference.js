const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function goodStretches(n, k, w, s, a) {
  let total = 0, wet = 0, good = 0;
  for (let i = 0; i < n; i++) {
    total += a[i];
    if (a[i] > 0) wet++;
    if (i >= k) {
      total -= a[i - k];
      if (a[i - k] > 0) wet--;
    }
    if (i >= k - 1 && wet >= w && total <= s) good++;
  }
  return good;
}

console.log(goodStretches(data[0], data[1], data[2], data[3], data.slice(4)));
