const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const key = new Array(n + 1); // key[r] = key of record r (1-based); the names do not matter
for (let r = 1; r <= n; r++) key[r] = Number(data[2 * r - 1]);
const p = new Array(n + 1); // the claimed order, p[1..n]
for (let x = 1; x <= n; x++) p[x] = Number(data[2 * n + x]);
let answer = "YES";
// Check 1, sorted: NOT_SORTED wins, so it goes first.
for (let x = 1; x < n; x++) {
  if (key[p[x]] > key[p[x + 1]]) {
    answer = "NO NOT_SORTED";
    break;
  }
}
// Check 2, stable: neighbours with equal keys keep their input order.
if (answer === "YES") {
  for (let x = 1; x < n; x++) {
    if (key[p[x]] === key[p[x + 1]] && p[x] > p[x + 1]) {
      answer = "NO NOT_STABLE";
      break;
    }
  }
}
process.stdout.write(answer + "\n");
