const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function rebateDays(k, register) {
  let total = 0;
  let skipped = 0;
  for (const day of register + "E") {
    if (day === "S") {
      skipped++;
    } else if (day === "E") {
      if (skipped >= k) total += skipped;
      skipped = 0;
    }
  }
  return total;
}

console.log(rebateDays(Number(data[1]), data[2]));
