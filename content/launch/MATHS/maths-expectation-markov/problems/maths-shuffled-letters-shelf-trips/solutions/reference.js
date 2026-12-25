const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// v holds n village codes. Return [p, q] in lowest terms.
function shelfTrips(n, v) {
  const codes = Int32Array.from(v).sort();
  let squares = 0;
  let run = 0;
  for (let i = 0; i < n; i++) {
    run = i > 0 && codes[i] === codes[i - 1] ? run + 1 : 1;
    squares += 2 * run - 1;
  }
  const p = n + n * n - squares;
  let a = p;
  let b = n;
  while (b !== 0) [a, b] = [b, a % b];
  return [p / a, n / a];
}

const n = data[0];
console.log(shelfTrips(n, data.slice(1, n + 1)).join(" "));
