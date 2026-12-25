const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// visits holds [in, out]. Return [largest number inside, first such minute].
function fullest(visits) {
  const starts = Float64Array.from(visits, (v) => v[0]).sort();
  const ends = Float64Array.from(visits, (v) => v[1]).sort();
  let inside = 0, best = 0, when = 0, left = 0;
  for (const minute of starts) {
    while (left < ends.length && ends[left] <= minute) {
      left++;
      inside--;
    }
    inside++;
    if (inside > best) {
      best = inside;
      when = minute;
    }
  }
  return [best, when];
}

const visits = [];
for (let i = 0; i < data[0]; i++) visits.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(fullest(visits).join(" "));
