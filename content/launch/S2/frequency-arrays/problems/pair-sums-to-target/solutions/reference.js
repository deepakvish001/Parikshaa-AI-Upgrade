const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The count array needs one box per value from 0 to the largest value: top + 1 boxes.
// The answer stays below 2^53, so a normal Number holds it exactly.
function countPairs(a, target) {
  let top = 0;
  for (const x of a) if (x > top) top = x;
  const cnt = new Int32Array(top + 1); // cnt[v] = how many cards BEFORE this one show v
  let pairs = 0;
  for (const x of a) {
    const need = target - x;
    if (need >= 0 && need <= top) pairs += cnt[need];
    cnt[x]++;
  }
  return pairs;
}

const n = Number(data[0]);
const target = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
process.stdout.write(countPairs(a, target) + "\n");
