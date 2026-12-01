const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a is the caller's array. Only a value below 0 changes; 0 is not negative.
function resetNegatives(a) {
  let count = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] < 0) {
      a[i] = 0;
      count++;
    }
  }
  return count;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const count = resetNegatives(a);
process.stdout.write(count + "\n" + a.join(" ") + "\n");
