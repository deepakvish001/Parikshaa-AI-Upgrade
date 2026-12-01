const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A NEW array without the k-th, 2k-th, ... values (positions counted from 1). v is not changed.
function skipEveryKth(v, k) {
  const kept = [];
  for (let i = 0; i < v.length; i++) {
    const pos = i + 1;
    if (pos % k === 0) continue;
    kept.push(v[i]);
  }
  return kept;
}

const n = Number(data[0]), k = Number(data[1]);
const v = [];
for (let i = 0; i < n; i++) v.push(Number(data[2 + i]));
const kept = skipEveryKth(v, k);
process.stdout.write(kept.length + "\n" + kept.join(" ") + "\n");
