const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// sleeps holds [a, b]. Return the longest run of minutes with nobody asleep.
function longestAwake(T, sleeps) {
  const pieces = [];
  for (const [a, b] of sleeps) {
    if (a < b) pieces.push([a, b]);
    else {
      pieces.push([a, T]);
      if (b > 0) pieces.push([0, b]);
    }
  }
  pieces.sort((x, y) => x[0] - y[0]);
  let best = 0;
  let reach = pieces[0][1];
  for (let i = 1; i < pieces.length; i++) {
    best = Math.max(best, pieces[i][0] - reach);
    reach = Math.max(reach, pieces[i][1]);
  }
  return Math.max(best, pieces[0][0] + (T - reach));
}

const n = data[0];
const T = data[1];
const sleeps = [];
for (let i = 0; i < n; i++) sleeps.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(longestAwake(T, sleeps));
