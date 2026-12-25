const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// m is the weight of the drop, drops holds the n other weights. Return true or false.
function canSwallowAll(m, n, drops) {
  const sorted = Int32Array.from(drops).sort();
  let weight = m;
  for (let i = 0; i < n; i++) {
    if (sorted[i] > weight) return false;
    weight += sorted[i];
  }
  return true;
}

const m = data[0];
const n = data[1];
console.log(canSwallowAll(m, n, data.slice(2, 2 + n)) ? "YES" : "NO");
