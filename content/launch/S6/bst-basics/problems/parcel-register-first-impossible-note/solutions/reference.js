const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstBad(m, seen, t) {
  let low = 0, high = 1000001, found = false;
  for (let i = 0; i < m; i++) {
    const x = seen[i];
    if (found || x <= low || x >= high) return i + 1;
    if (x < t) low = x;
    else if (x > t) high = x;
    else found = true;
  }
  return 0;
}

console.log(firstBad(data[0], data.slice(2), data[1]));
