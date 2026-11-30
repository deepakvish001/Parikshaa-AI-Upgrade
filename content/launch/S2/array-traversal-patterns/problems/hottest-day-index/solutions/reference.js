const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The box of the highest temperature. Box 0 is a real candidate, and strict >
// keeps the first day when two days tie.
function hottestDay(a) {
  let best = 0;
  for (let i = 1; i < a.length; i++) {
    if (a[i] > a[best]) {
      best = i;
    }
  }
  return best;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(String(hottestDay(a) + 1) + "\n");
