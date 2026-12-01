const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

let k = 0;
let target = 0;
let lineW = [];     // weights along the line, heaviest first
let used = [];   // used[p]: parcel at line position p is already in a truck
let truck = [];  // truck[p]: truck number (1..k) of line position p

// Starts truck t (0-based) with the first free parcel; true when every parcel gets a truck.
function openTruck(t) {
  const n = lineW.length;
  // Base case: k - 1 trucks are full, so the free parcels weigh exactly target. They are the last truck.
  if (t === k - 1) {
    for (let p = 0; p < n; p++) if (!used[p]) truck[p] = t + 1;
    return true;
  }
  // freeAfter[p] = weight of the free parcels at line positions p .. n - 1 (for the bound).
  const freeAfter = new Array(n + 1).fill(0);
  for (let p = n - 1; p >= 0; p--) freeAfter[p] = freeAfter[p + 1] + (used[p] ? 0 : lineW[p]);
  // Symmetry: a new truck always starts with the first free parcel.
  let first = 0;
  while (used[first]) first++;
  used[first] = true;
  truck[first] = t + 1;
  if (loadTruck(t, first + 1, lineW[first], freeAfter)) return true;
  used[first] = false;
  truck[first] = 0;
  return false;
}

// Adds parcels from line position start on to truck t, which already holds load.
function loadTruck(t, start, load, freeAfter) {
  if (load === target) return openTruck(t + 1);
  let tried = -1;
  for (let p = start; p < lineW.length; p++) {
    // Bound: all free parcels from here on cannot fill the truck.
    if (load + freeAfter[p] < target) break;
    const x = lineW[p];
    // Capacity, and equal weights: a parcel as heavy as the one that just failed fails too.
    if (used[p] || load + x > target || x === tried) continue;
    used[p] = true;
    truck[p] = t + 1;
    if (loadTruck(t, p + 1, load + x, freeAfter)) return true;
    used[p] = false;
    truck[p] = 0;
    tried = x;
    // Fail fast: x filled the truck exactly and still failed.
    if (load + x === target) break;
  }
  return false;
}

// Returns the truck (1..k) of every parcel in input order, or null when no packing exists.
function packTrucks(w, kk) {
  const n = w.length;
  k = kk;
  const total = w.reduce((a, b) => a + b, 0);
  if (total % k !== 0) return null;
  target = total / k;
  if (Math.max(...w) > target) return null;
  // The line: heaviest first, equal weights in input order.
  const order = [...Array(n).keys()].sort((a, b) => w[b] - w[a] || a - b);
  lineW = order.map((i) => w[i]);
  used = new Array(n).fill(false);
  truck = new Array(n).fill(0);
  if (!openTruck(0)) return null;
  const answer = new Array(n);
  for (let p = 0; p < n; p++) answer[order[p]] = truck[p];
  return answer;
}

const n = data[0];
const answer = packTrucks(data.slice(2, 2 + n), data[1]);
process.stdout.write(answer === null ? "NO\n" : "YES\n" + answer.join(" ") + "\n");
