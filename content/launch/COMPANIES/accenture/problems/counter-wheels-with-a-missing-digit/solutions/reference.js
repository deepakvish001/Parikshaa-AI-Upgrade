const [b, d, k] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function tokenNumber(b, d, k) {
  const works = [];
  for (let x = 0; x < b; x++) if (x !== d) works.push(x);
  let digits = "";
  while (k > 0) {
    if (d === 0) k--;
    digits = works[k % (b - 1)] + digits;
    k = Math.floor(k / (b - 1));
  }
  return digits;
}

console.log(tokenNumber(b, d, k));
