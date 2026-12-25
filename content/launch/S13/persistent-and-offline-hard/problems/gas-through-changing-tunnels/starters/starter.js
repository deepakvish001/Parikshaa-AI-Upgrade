const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[i] is [1, a, b], [2, i], [3, c, g] or [4, c]. Return the values of all readings.
function gasReadings(n, events) {
  // TODO: your code here
  return events.filter((e) => e[0] === 4).map(() => 0);
}

// read the input, solve, print
