const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);
const n = data[0];
let tens = 0, twenties = 0; // a 50 is never useful as change
let answer = "YES";
for (let i = 0; i < n; i++) {
  const note = data[1 + i];
  let ok;
  if (note === 10) {
    tens++;
    continue;
  }
  if (note === 20) {
    ok = tens >= 1;
    if (ok) {
      tens--;
      twenties++;
    }
  } else {
    // Change of 40 with the biggest notes first.
    const use20 = Math.min(2, twenties);
    const need10 = (40 - 20 * use20) / 10;
    ok = tens >= need10;
    if (ok) {
      twenties -= use20;
      tens -= need10;
    }
  }
  if (!ok) {
    answer = String(i + 1);
    break;
  }
}
process.stdout.write(answer + "\n");
