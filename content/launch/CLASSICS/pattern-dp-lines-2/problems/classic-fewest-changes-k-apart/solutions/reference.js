const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestChanges(k, a) {
  let changes = 0;
  for (let route = 0; route < k; route++) {
    const ends = [];
    let length = 0;
    for (let i = route; i < a.length; i += k) {
      let lo = 0;
      let hi = ends.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (ends[mid] <= a[i]) lo = mid + 1;
        else hi = mid;
      }
      ends[lo] = a[i];
      length++;
    }
    changes += length - ends.length;
  }
  return changes;
}

console.log(String(fewestChanges(data[1], data.slice(2))));
