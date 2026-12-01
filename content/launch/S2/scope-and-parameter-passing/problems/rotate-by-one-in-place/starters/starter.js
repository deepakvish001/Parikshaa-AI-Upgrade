const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Move every value one box to the left, and the first value to the last box.
// Change the array a itself: the code below prints a after the call.
function rotateLeftOnce(a) {
  // TODO: your code here
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
rotateLeftOnce(a);
process.stdout.write(a.join(" ") + "\n");
