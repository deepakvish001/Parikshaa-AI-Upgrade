const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Count the minutes 1..t in which exactly one bell rings.
function aloneMinutes(a, b, t) {
  let x = a, y = b;
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  const common = (a / x) * b;
  return Math.floor(t / a) + Math.floor(t / b) - 2 * Math.floor(t / common);
}

const [a, b, t] = data;
console.log(String(aloneMinutes(a, b, t)));
