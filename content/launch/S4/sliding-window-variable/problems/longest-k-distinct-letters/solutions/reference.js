const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
const s = data[2];
// count[c] = copies of letter c in the window s[left..right]; distinct = letters with count > 0.
const count = new Array(26).fill(0);
let distinct = 0, left = 0, best = 0;
for (let right = 0; right < n; right++) {
  const c = s.charCodeAt(right) - 97;
  if (count[c] === 0) distinct++;
  count[c]++;
  while (distinct > k) {
    const d = s.charCodeAt(left) - 97;
    count[d]--;
    if (count[d] === 0) distinct--; // the last copy of that letter left the window
    left++;
  }
  if (right - left + 1 > best) best = right - left + 1;
}
process.stdout.write(best + "\n");
