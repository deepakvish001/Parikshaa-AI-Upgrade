const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the patient in bed i + 1. Return the fewest porter trips.
function fewestPorterTrips(n, p) {
  if (n % 2 === 1) return 0;
  let trips = 0;
  for (let i = 0; i < n; i += 2) trips += 1 - (p[i] % 2);
  return trips;
}

console.log(fewestPorterTrips(data[0], data.slice(1)));
