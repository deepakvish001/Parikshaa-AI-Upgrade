const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestMoves(n, a, b) {
  const steps = new Array(n);
  let run = 0, total = 0;
  for (let i = 0; i < n; i++) {
    run += b[i] - a[i];
    steps[i] = run;
    total += run;
  }
  if (run !== 0 || total % n !== 0) return -1;
  const first = -(total / n);
  let x = 0, sum = 0, low = 0;
  for (let i = 0; i < n; i++) {
    sum += x;
    low = Math.min(low, x);
    x += first + steps[i];
  }
  return sum - n * low;
}

console.log(fewestMoves(d[0], d.slice(1, d[0] + 1), d.slice(d[0] + 1)));
