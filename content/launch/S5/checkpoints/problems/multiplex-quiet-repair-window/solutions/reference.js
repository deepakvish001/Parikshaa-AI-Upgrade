const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// shows holds [s, e] pairs. Return the longest free stretch.
function longestQuiet(T, c, shows) {
  shows.sort((a, b) => a[0] - b[0]);
  let reach = 0;
  let best = 0;
  for (const [s, e] of shows) {
    best = Math.max(best, s - reach);
    reach = Math.max(reach, e + c);
  }
  return Math.max(best, T - reach);
}

const [n, T, c] = data;
const shows = [];
for (let i = 0; i < n; i++) shows.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(longestQuiet(T, c, shows));
