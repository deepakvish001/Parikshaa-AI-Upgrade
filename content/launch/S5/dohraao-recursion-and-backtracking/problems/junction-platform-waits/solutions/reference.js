const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Returns [trains that waited, total minutes of waiting].
// The total stays below about 5 * 10^13, far under 2^53, so a Number is exact.
function platformWaits(mainTimes, branchTimes, a, b) {
  const n = mainTimes.length;
  const m = branchTimes.length;
  let i = 0;
  let j = 0;
  let freeAt = 0;
  let waited = 0;
  let total = 0;
  while (i < n || j < m) {
    let arrive;
    let dur;
    // On a tie the main-line train goes first.
    if (j === m || (i < n && mainTimes[i] <= branchTimes[j])) {
      arrive = mainTimes[i++];
      dur = a;
    } else {
      arrive = branchTimes[j++];
      dur = b;
    }
    const start = Math.max(arrive, freeAt);
    const wait = start - arrive;
    if (wait > 0) {
      waited++;
      total += wait;
    }
    freeAt = start + dur;
  }
  return [waited, total];
}

const n = Number(data[0]);
const m = Number(data[1]);
const a = Number(data[2]);
const b = Number(data[3]);
const mainTimes = data.slice(4, 4 + n).map(Number);
const branchTimes = data.slice(4 + n, 4 + n + m).map(Number);
const [waited, total] = platformWaits(mainTimes, branchTimes, a, b);
process.stdout.write(waited + " " + total + "\n");
