const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a has n weights. Return the weights of the lightest-front row.
function lightestRow(n, limit, a) {
  let low = a[0];
  for (const x of a) low = Math.min(low, x);
  const movable = Int32Array.from(a.filter((x) => x + low <= limit)).sort();
  let used = 0;
  return a.map((x) => (x + low <= limit ? movable[used++] : x));
}

const n = data[0];
const limit = data[1];
console.log(lightestRow(n, limit, data.slice(2)).join(" "));
