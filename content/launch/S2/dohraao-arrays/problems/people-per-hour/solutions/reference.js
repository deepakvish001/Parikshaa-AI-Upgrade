const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const HOURS = 24;

// cnt[h] = how many visitors are inside during hour h. A visitor is inside in every hour s..e, both included.
function hourCounts(starts, ends) {
  const cnt = new Array(HOURS).fill(0);
  for (let k = 0; k < starts.length; k++) {
    for (let h = starts[k]; h <= ends[k]; h++) {
      cnt[h]++;
    }
  }
  return cnt;
}

// Only a strictly bigger count replaces best, so on a tie the smallest hour stays.
function busiestHour(cnt) {
  let best = 0;
  for (let h = 1; h < HOURS; h++) {
    if (cnt[h] > cnt[best]) best = h;
  }
  return best;
}

// Every one of the 24 hours is checked.
function emptyHours(cnt) {
  let empty = 0;
  for (let h = 0; h < HOURS; h++) {
    if (cnt[h] === 0) empty++;
  }
  return empty;
}

function main() {
  const n = Number(data[0]);
  const starts = [];
  const ends = [];
  for (let k = 0; k < n; k++) {
    starts.push(Number(data[1 + 2 * k]));
    ends.push(Number(data[2 + 2 * k]));
  }
  const cnt = hourCounts(starts, ends);
  process.stdout.write(cnt.join(" ") + "\n" + busiestHour(cnt) + "\n" + emptyHours(cnt) + "\n");
}

main();
