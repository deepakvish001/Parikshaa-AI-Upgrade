const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [the earliest most crowded day, the number of students on it].
function busiestDay(d, a) {
  const same = new Int32Array(d + 1);
  const washers = new Int32Array(d + 1);
  for (const v of a) same[v]++;
  for (let v = 1; v <= d; v++) {
    if (same[v] === 0) continue;
    for (let day = v; day <= d; day += v) washers[day] += same[v];
  }
  let best = 1;
  for (let day = 2; day <= d; day++) if (washers[day] > washers[best]) best = day;
  return [best, washers[best]];
}

console.log(busiestDay(data[1], data.slice(2, 2 + data[0])).join(" "));
