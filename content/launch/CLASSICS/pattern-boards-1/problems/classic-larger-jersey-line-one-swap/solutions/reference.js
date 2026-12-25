const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the new line; a has at least one number.
function oneSwapDown(a) {
  const n = a.length;
  let i = n - 2;
  while (i >= 0 && a[i] <= a[i + 1]) i--;
  if (i < 0) return a;
  let best = i + 1;
  for (let j = i + 1; j < n; j++) {
    if (a[j] < a[i] && a[j] > a[best]) best = j;
  }
  [a[i], a[best]] = [a[best], a[i]];
  return a;
}

console.log(oneSwapDown(data.slice(1)).join(" "));
