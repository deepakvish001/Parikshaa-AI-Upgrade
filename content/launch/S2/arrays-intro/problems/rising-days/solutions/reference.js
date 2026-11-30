const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Count the days, from day 2 on, that are strictly warmer than the day before.
function countRisingDays(a) {
  const n = a.length;
  let count = 0;
  for (let i = 1; i < n; i++) {
    if (a[i] > a[i - 1]) {
      count++;
    }
  }
  return count;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(countRisingDays(a) + "\n");
