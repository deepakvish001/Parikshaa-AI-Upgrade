const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Start from boxes 0 and 1: the bigger is first, the other is second.
// A repeat of the top score is a different player, so it can be second.
function topTwoSum(a) {
  let first = a[0];
  let second = a[1];
  if (a[1] > a[0]) {
    first = a[1];
    second = a[0];
  }
  for (let i = 2; i < a.length; i++) {
    if (a[i] > first) {
      second = first;
      first = a[i];
    } else if (a[i] > second) {
      second = a[i];
    }
  }
  return first + second;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(String(topTwoSum(a)) + "\n");
