const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lastBoat(weight, cap) {
  const n = weight.length, k = cap.length;
  const later = [];
  for (let i = 0; i < n; i++) {
    const row = new Array(k + 1).fill(k);
    for (let b = k - 1; b >= 0; b--) row[b] = cap[b] >= weight[i] ? b : row[b + 1];
    later.push(row);
  }
  const size = 1 << n;
  const boatOf = new Int32Array(size).fill(k);
  const load = new Int32Array(size);
  boatOf[0] = 0;
  for (let mask = 0; mask + 1 < size; mask++) {
    const boat = boatOf[mask], used = load[mask];
    if (boat === k) continue;
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) continue;
      let b = boat, u;
      if (weight[i] <= cap[boat] - used) u = used + weight[i];
      else {
        b = later[i][boat + 1];
        u = weight[i];
      }
      const m = mask | (1 << i);
      if (b < boatOf[m] || (b === boatOf[m] && u < load[m])) {
        boatOf[m] = b;
        load[m] = u;
      }
    }
  }
  return boatOf[size - 1] < k ? boatOf[size - 1] + 1 : -1;
}

const n = d[0], k = d[1];
console.log(lastBoat(d.slice(2, 2 + n), d.slice(2 + n, 2 + n + k)));
