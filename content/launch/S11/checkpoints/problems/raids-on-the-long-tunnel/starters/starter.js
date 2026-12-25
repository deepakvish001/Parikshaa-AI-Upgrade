const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Raid i happens at minute t[i] on cells l[i]..r[i]. Return the q counts.
function hidingPlaces(w, t, l, r) {
  // TODO: your code here
  return new Array(t.length).fill(0);
}

// read the input, solve, print
