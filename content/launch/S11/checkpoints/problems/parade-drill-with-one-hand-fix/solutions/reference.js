const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [how many cadets can be set by hand, the smallest of them], or [0, 0].
function countCadets(n, m, a, b) {
  let total = 0;
  let weighted = 0;
  for (let i = 1; i <= n; i++) {
    const gap = b[i - 1] - a[i - 1];
    total = (((total + gap) % m) + m) % m;
    weighted = (((weighted + i * gap) % m) + m) % m;
  }
  let found = 0;
  let first = 0;
  for (let i = 1; i <= n; i++) {
    if ((i * total) % m === weighted) {
      found++;
      if (first === 0) first = i;
    }
  }
  return [found, first];
}

const [n, m] = data;
console.log(countCadets(n, m, data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n)).join(" "));
