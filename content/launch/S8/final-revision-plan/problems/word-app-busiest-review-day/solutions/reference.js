const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [day, reviews] for the day with the most reviews.
function busiestDay(learned, gaps) {
  const days = new Int32Array(learned.length * gaps.length);
  let at = 0;
  for (const d of learned) for (const g of gaps) days[at++] = d + g;
  days.sort();
  let bestDay = 0, best = 0, run = 0, last = 0;
  for (const day of days) {
    run = day === last ? run + 1 : 1;
    last = day;
    if (run > best) {
      best = run;
      bestDay = day;
    }
  }
  return [bestDay, best];
}

const n = data[0];
console.log(busiestDay(data.slice(2, 2 + n), data.slice(2 + n)).join(" "));
