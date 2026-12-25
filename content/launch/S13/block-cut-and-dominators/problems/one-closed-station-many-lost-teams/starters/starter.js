const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const next = () => data[at++];

// tracks holds [u, v], crews holds [r, stations]. Return one count for each crew.
function riskyStations(n, tracks, crews) {
  // TODO: your code here
  return crews.map(() => 0);
}

// read the input, solve, print
