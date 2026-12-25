const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// bulbs is a string of '0' and '1'. Return the fewest presses, or -1.
function minPresses(n, bulbs) {
  let odd = 0;
  let presses = 0;
  for (let i = 0; i < n; i++) {
    if (bulbs[i] === "1") odd ^= 1;
    presses += odd;
  }
  return odd ? -1 : presses;
}

console.log(minPresses(Number(data[0]), data[1]));
