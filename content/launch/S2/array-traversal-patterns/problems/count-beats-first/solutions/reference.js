const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Compare every score after box 0 with the first score. Only a strictly bigger score counts.
function countBeatsFirst(a) {
  const first = a[0];
  let count = 0;
  for (let i = 1; i < a.length; i++) {
    if (a[i] > first) {
      count++;
    }
  }
  return count;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(String(countBeatsFirst(a)) + "\n");
