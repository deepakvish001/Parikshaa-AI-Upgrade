const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a[1..n+1] holds roll numbers in 1..n. Read slip i as an arrow i -> a[i].
// No slip holds n + 1, so slip n + 1 is never pointed to: start there.
function findRepeat(a, n) {
  let slow = n + 1;
  let fast = n + 1;
  // Phase 1: slow follows 1 arrow, fast follows 2, until they stand on the same slip.
  do {
    slow = a[slow];
    fast = a[a[fast]];
  } while (slow !== fast);
  // Phase 2: slow goes back to slip n + 1; both follow 1 arrow. They meet where the loop begins.
  slow = n + 1;
  while (slow !== fast) {
    slow = a[slow];
    fast = a[fast];
  }
  return slow;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const a = new Int32Array(n + 2);
  for (let i = 1; i <= n + 1; i++) a[i] = Number(data[pos++]);
  out.push(String(findRepeat(a, n)));
}
process.stdout.write(out.join("\n") + "\n");
