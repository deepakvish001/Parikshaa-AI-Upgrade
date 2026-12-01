const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// JavaScript has no nextPermutation, so we write it: the same 4 steps as C++.
// Sort with (x, y) => x - y: the default sort compares numbers as text, and "10" < "9".
const n = data[0], d = data[1];
const a = data.slice(2, 2 + n).sort((x, y) => x - y);

function nextPerm() {
  let i = n - 2;
  while (i >= 0 && a[i] >= a[i + 1]) i--;
  if (i < 0) return false;
  let j = n - 1;
  while (a[j] <= a[i]) j--;
  [a[i], a[j]] = [a[j], a[i]];
  for (let l = i + 1, r = n - 1; l < r; l++, r--) [a[l], a[r]] = [a[r], a[l]];
  return true;
}

let count = 0;
let best = null;
do {
  let ok = true;
  for (let i = 0; i + 1 < n; i++) {
    if (Math.abs(a[i] - a[i + 1]) < d) {
      ok = false;
      break;
    }
  }
  if (ok) {
    count++;
    if (best === null) best = a.slice();
  }
} while (nextPerm());
process.stdout.write(count + "\n" + (best === null ? "NONE" : best.join(" ")) + "\n");
