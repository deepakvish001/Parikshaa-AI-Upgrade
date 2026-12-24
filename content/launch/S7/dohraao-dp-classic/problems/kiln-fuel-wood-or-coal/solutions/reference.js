const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestFire(S, w, c) {
  let wood = w[0], one = c[0], two = Infinity;
  for (let i = 1; i < w.length; i++) {
    const nwood = w[i] + Math.min(wood, one + S, two + S);
    const none = c[i] + wood + S;
    const ntwo = c[i] + one;
    wood = nwood;
    one = none;
    two = ntwo;
  }
  return Math.min(wood, one, two);
}

const n = data[0], S = data[1];
console.log(cheapestFire(S, data.slice(2, n + 2), data.slice(n + 2)));
