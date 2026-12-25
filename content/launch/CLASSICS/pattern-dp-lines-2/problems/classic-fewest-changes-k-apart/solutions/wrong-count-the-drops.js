const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestChanges(k, a) {
  let changes = 0;
  for (let route = 0; route < k; route++) {
    for (let i = route + k; i < a.length; i += k) if (a[i] < a[i - k]) changes++;
  }
  return changes;
}

console.log(String(fewestChanges(data[1], data.slice(2))));
