const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Reverse only the first k boxes of a, in place. The boxes from k on stay where they are.
// Change the array a itself: the code below prints a after the call.
function reverseFirstK(a, k) {
  // TODO: your code here
}

const n = Number(data[0]);
const k = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
reverseFirstK(a, k);
process.stdout.write(a.join(" ") + "\n");
