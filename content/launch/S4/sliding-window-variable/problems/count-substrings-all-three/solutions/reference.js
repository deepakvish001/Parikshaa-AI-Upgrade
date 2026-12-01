const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];
// The count stays below 2^53, so a plain Number holds it exactly.
const cnt = { R: 0, G: 0, B: 0 };   // colours in the window s[left..right]
let left = 0, ans = 0;
for (let right = 0; right < n; right++) {
  cnt[s[right]]++;
  while (cnt.R > 0 && cnt.G > 0 && cnt.B > 0) {
    cnt[s[left]]--;
    left++;
  }
  ans += left;   // pieces s[i..right] with i < left hold all 3 colours
}
process.stdout.write(String(ans) + "\n");
