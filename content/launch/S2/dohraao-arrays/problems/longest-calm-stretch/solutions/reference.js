const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// cur = length of the calm stretch that ends at box i; best is checked at every step.
// Values up to 10^9 and gaps up to 2·10^9 are exact in a JavaScript number.
function longestCalm(a, d) {
  let best = 1;
  let cur = 1;
  for (let i = 1; i < a.length; i++) {
    const gap = Math.abs(a[i] - a[i - 1]);
    if (gap <= d) cur++;
    else cur = 1;
    best = Math.max(best, cur);
  }
  return best;
}

function main() {
  const n = Number(data[0]);
  const d = Number(data[1]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
  process.stdout.write(longestCalm(a, d) + "\n");
}

main();
