const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Swap boxes 0 and 1, then 2 and 3, and so on, in place. With an odd length the last box stays.
// Change the array a itself: the code below prints a after the call.
function swapNeighbourPairs(a) {
  // TODO: your code here
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
swapNeighbourPairs(a);
process.stdout.write(a.join(" ") + "\n");
