const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function seasonPoints(our, their) {
  let points = 0;
  for (let i = 0; i < our.length; i++) {
    if (our[i] > their[i]) points += 3;
    else if (our[i] === their[i]) points += 1;
  }
  return points;
}

const n = data[0];
console.log(seasonPoints(data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1)));
