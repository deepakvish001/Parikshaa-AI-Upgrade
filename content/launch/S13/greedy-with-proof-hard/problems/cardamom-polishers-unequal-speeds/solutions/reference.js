const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lots holds [kilograms, rupees]. Return the largest earning.
function bestValue(T, speeds, lots) {
  const m = speeds.length;
  const limit = [0]; // limit[k]: what k lots can get together
  for (const s of speeds.slice().sort((a, b) => b - a)) limit.push(limit[limit.length - 1] + s * T);
  const largest = []; // the m - 1 largest amounts so far, from large to small
  let used = 0;
  let earned = 0;
  for (const [kilos, rupees] of lots.slice().sort((a, b) => b[1] - a[1])) {
    let room = limit[m] - used;
    let before = 0;
    for (let k = 0; k < largest.length; k++) {
      room = Math.min(room, limit[k + 1] - before);
      before += largest[k];
    }
    room = Math.min(room, limit[largest.length + 1] - before);
    const give = Math.min(kilos, room);
    used += give;
    earned += give * rupees;
    let place = largest.length;
    while (place > 0 && largest[place - 1] < give) place--;
    largest.splice(place, 0, give);
    if (largest.length === m) largest.pop();
  }
  return earned;
}

const [n, m, T] = data;
const lots = [];
for (let i = 0; i < n; i++) lots.push([data[3 + m + 2 * i], data[4 + m + 2 * i]]);
console.log(bestValue(T, data.slice(3, 3 + m), lots));
