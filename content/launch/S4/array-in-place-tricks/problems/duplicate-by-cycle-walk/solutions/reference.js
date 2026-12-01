const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, n + 2);   // a[0..n], every value in 1..n
// slot i is an arrow i -> a[i]; the loop reached from slot 0 starts at the duplicate
let slow = a[0];
let fast = a[a[0]];
while (slow !== fast) {   // phase 1: 1 step and 2 steps until they meet
  slow = a[slow];
  fast = a[a[fast]];
}
slow = 0;
while (slow !== fast) {   // phase 2: 1 step each; they meet at the start of the loop
  slow = a[slow];
  fast = a[fast];
}
process.stdout.write(slow + "\n");
