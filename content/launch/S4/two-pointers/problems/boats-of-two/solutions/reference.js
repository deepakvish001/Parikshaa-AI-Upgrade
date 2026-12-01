const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);
const n = Number(data[0]), cap = Number(data[1]);
// A typed array sorts numbers by value (a plain array would sort them as strings).
const w = new Float64Array(n);
for (let i = 0; i < n; i++) w[i] = Number(data[2 + i]);
w.sort();
// l is the lightest person still on the ghat, r the heaviest. The heaviest always gets a boat
// now; the lightest joins if the 2 fit together.
let l = 0, r = n - 1, boats = 0;
while (l <= r) {
  if (l < r && w[l] + w[r] <= cap) {
    l++;
  }
  r--;
  boats++;
}
process.stdout.write(boats + "\n");
