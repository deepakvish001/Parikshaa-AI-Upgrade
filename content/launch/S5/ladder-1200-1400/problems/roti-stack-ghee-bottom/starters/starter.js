const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

class RotiPlate {
  constructor() {
    // TODO: your fields here
  }
  // Put c rotis with x grams of ghee each on top of the plate.
  push(x, c) {
    // TODO: your code here
  }
  // Pour v grams on each of the bottom k rotis (on every roti if there are fewer than k).
  pour(k, v) {
    // TODO: your code here
  }
  // Take the top roti off and return its ghee, or -1 if the plate is empty.
  serve() {
    // TODO: your code here
    return 0;
  }
}

// read the input, solve, print
