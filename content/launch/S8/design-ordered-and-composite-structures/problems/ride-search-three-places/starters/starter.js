const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class RideSearch {
  ride(place) { return 0; }
  suggest(prefix) { return []; }
}

// read the input, solve, print
