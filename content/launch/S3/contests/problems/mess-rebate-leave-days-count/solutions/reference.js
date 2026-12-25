const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// days holds 'P', 'A' and 'H'; k is the shortest paid leave.
function rebateDays(days, k) {
  let total = 0;
  let run = 0;
  for (const ch of days + "P") {
    if (ch === "A") {
      run++;
    } else if (ch === "P") {
      if (run >= k) total += run;
      run = 0;
    }
  }
  return total;
}

console.log(rebateDays(data[1], Number(data[0])));
