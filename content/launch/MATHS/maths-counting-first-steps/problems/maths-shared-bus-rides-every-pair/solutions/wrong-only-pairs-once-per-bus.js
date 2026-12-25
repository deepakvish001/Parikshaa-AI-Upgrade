const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rides holds the bus numbers of all students' lists, one after another. Return the sum over pairs.
function sharedRides(b, rides) {
  const riders = new Int32Array(b + 1);
  let total = 0;
  for (const bus of rides) {
    total += riders[bus] === 1 ? 1 : 0;
    riders[bus]++;
  }
  return total;
}

const rides = [];
let at = 2;
for (let i = 0; i < data[0]; i++) {
  const t = data[at++];
  for (let j = 0; j < t; j++) rides.push(data[at++]);
}
console.log(String(sharedRides(data[1], rides)));
