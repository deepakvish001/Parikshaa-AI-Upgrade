// JavaScript has no next_permutation either: the same 3 steps. The names are plain
// capital letters, so < on strings is the same dictionary order as in C++ and Java.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = data.slice(1, 1 + n).sort();
function nextPermutation() {
  let i = n - 2;
  while (i >= 0 && a[i] >= a[i + 1]) i--;
  if (i < 0) return false;
  let j = n - 1;
  while (a[j] <= a[i]) j--;
  [a[i], a[j]] = [a[j], a[i]];
  for (let l = i + 1, r = n - 1; l < r; l++, r--) [a[l], a[r]] = [a[r], a[l]];
  return true;
}
const out = [];
let count = 0;
do {
  count++;
  out.push(a.join(" "));
} while (nextPermutation());
out.push(String(count));
process.stdout.write(out.join("\n") + "\n");
