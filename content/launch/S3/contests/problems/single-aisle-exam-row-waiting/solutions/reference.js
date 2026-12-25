const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[0] belongs to the student next to the way out.
function totalWaiting(t) {
  let latest = 0;
  let total = 0;
  for (const x of t) {
    latest = Math.max(latest, x);
    total += latest - x;
  }
  return total;
}

console.log(totalWaiting(data.slice(1)));
