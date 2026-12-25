const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a has the n trays in order. Return the number of stretches Gauri wins.
function goodStretches(n, a) {
  const seen = new Int32Array(1 << 20);
  seen[0] = 1;
  let prefix = 0;
  let run = 0;
  let total = 0;
  for (let i = 0; i < n; i++) {
    prefix ^= a[i];
    run = a[i] === 1 ? run + 1 : 0;
    total += i + 1 - seen[prefix] - (run % 2);
    seen[prefix]++;
  }
  return total;
}

console.log(String(goodStretches(data[0], data.slice(1))));
