const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cabs = [x1, y1, x2, y2]; rides[i] = [px, py, dx, dy, E, L, f].
function twoCabFare(cabs, rides) {
  const n = rides.length, full = (1 << n) - 1, far = 1e9;
  const length = rides.map((r) => Math.abs(r[0] - r[2]) + Math.abs(r[1] - r[3]));
  const fare = new Array(full + 1).fill(0);
  for (let mask = 1; mask <= full; mask++) {
    const low = 31 - Math.clz32(mask & -mask);
    fare[mask] = fare[mask & (mask - 1)] + rides[low][6];
  }
  function setsOf(x, y) {
    const value = new Array(full + 1).fill(0);
    const end = new Int32Array((full + 1) * n).fill(far);
    for (let i = 0; i < n; i++) {
      const arrive = Math.abs(x - rides[i][0]) + Math.abs(y - rides[i][1]);
      if (arrive <= rides[i][5]) end[(1 << i) * n + i] = Math.max(arrive, rides[i][4]) + length[i];
    }
    for (let mask = 1; mask <= full; mask++)
      for (let i = 0; i < n; i++) {
        const time = end[mask * n + i];
        if (time === far) continue;
        value[mask] = fare[mask];
        for (let j = 0; j < n; j++) {
          if ((mask >> j) & 1) continue;
          const arrive = time + Math.abs(rides[i][2] - rides[j][0]) + Math.abs(rides[i][3] - rides[j][1]);
          if (arrive > rides[j][5]) continue;
          const to = (mask | (1 << j)) * n + j;
          const done = Math.max(arrive, rides[j][4]) + length[j];
          if (done < end[to]) end[to] = done;
        }
      }
    return value;
  }
  const one = setsOf(cabs[0], cabs[1]);
  const two = setsOf(cabs[2], cabs[3]);
  for (let bit = 0; bit < n; bit++)
    for (let mask = 0; mask <= full; mask++)
      if ((mask >> bit) & 1) two[mask] = Math.max(two[mask], two[mask ^ (1 << bit)]);
  let best = 0;
  for (let mask = 0; mask <= full; mask++) best = Math.max(best, one[mask] + two[full ^ mask]);
  return best;
}

const n = data[0];
const cabs = data.slice(1, 5);
const rides = [];
for (let i = 0; i < n; i++) rides.push(data.slice(5 + 7 * i, 12 + 7 * i));
console.log(String(twoCabFare(cabs, rides)));
