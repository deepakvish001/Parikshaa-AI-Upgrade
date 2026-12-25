const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the anticlockwise turn numbers, or null if impossible.
function turnWheel(n, m, t) {
  const total = (n * (n + 1)) / 2;
  let need = (((total - t) % m) + m) % m;
  if (need % 2 === 1) {
    if (m % 2 === 0) return null;
    need += m;
  }
  let k = need / 2;
  if (k > total) return null;
  const chosen = [];
  for (let step = n; step >= 1; step--) {
    if (step <= k) {
      chosen.push(step);
      k -= step;
    }
  }
  return chosen;
}

const chosen = turnWheel(data[0], data[1], data[2]);
if (chosen === null) console.log(-1);
else {
  console.log(chosen.length);
  if (chosen.length) console.log(chosen.join(" "));
}
