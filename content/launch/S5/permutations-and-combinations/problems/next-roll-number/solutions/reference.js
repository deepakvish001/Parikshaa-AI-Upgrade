const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function nextOrder(a) {
  const n = a.length;
  // 1. Pivot: walk from the right while the values do not go up.
  let i = n - 2;
  while (i >= 0 && a[i] >= a[i + 1]) i--;
  if (i >= 0) {
    // 2. Swap the pivot with the rightmost value that is bigger than it.
    let j = n - 1;
    while (a[j] <= a[i]) j--;
    [a[i], a[j]] = [a[j], a[i]];
  }
  // 3. Reverse the tail after i (the whole array when there is no pivot).
  let lo = i + 1;
  let hi = n - 1;
  while (lo < hi) {
    [a[lo], a[hi]] = [a[hi], a[lo]];
    lo++;
    hi--;
  }
  return i >= 0;
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let c = 0; c < t; c++) {
  const n = Number(data[pos]);
  const a = data.slice(pos + 1, pos + 1 + n).map(Number);
  pos += 1 + n;
  const found = nextOrder(a);
  out.push((found ? "next " : "wrapped ") + a.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
