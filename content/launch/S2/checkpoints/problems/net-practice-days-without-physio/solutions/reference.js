const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function soloDays(n, a, b) {
  let x = a;
  let y = b;
  while (y !== 0) {
    const r = x % y;
    x = y;
    y = r;
  }
  const both = (a / x) * b;
  return Math.floor(n / a) - Math.floor(n / both);
}

console.log(soloDays(data[0], data[1], data[2]));
