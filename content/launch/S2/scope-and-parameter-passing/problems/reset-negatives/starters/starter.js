const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Set every negative value of the caller's array a to 0. Return how many changed.
function resetNegatives(a) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const count = resetNegatives(a);
process.stdout.write(count + "\n" + a.join(" ") + "\n");
