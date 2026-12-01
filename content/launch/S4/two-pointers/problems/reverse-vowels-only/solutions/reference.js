const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);
const n = Number(data[0]);
const s = data[1].split("");
const vowels = new Set("aeiouAEIOU"); // both cases count
// l walks right from the start, r walks left from the end. Each pair of vowels they stop on swaps.
let l = 0, r = n - 1;
while (l < r) {
  if (!vowels.has(s[l])) {
    l++;
  } else if (!vowels.has(s[r])) {
    r--;
  } else {
    const t = s[l];
    s[l] = s[r];
    s[r] = t;
    l++;
    r--;
  }
}
process.stdout.write(s.join("") + "\n");
