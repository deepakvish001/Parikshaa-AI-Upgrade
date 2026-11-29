const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Start from box 0: it is the best so far and has been seen once.
// A new best starts its count again at 1; an equal value adds 1.
function maxAndItsCount(a) {
  let best = a[0];
  let count = 1;
  for (let i = 1; i < a.length; i++) {
    if (a[i] > best) {
      best = a[i];
      count = 1;
    } else if (a[i] === best) {
      count++;
    }
  }
  return { value: best, count: count };
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const r = maxAndItsCount(a);
process.stdout.write(r.value + " " + r.count + "\n");
