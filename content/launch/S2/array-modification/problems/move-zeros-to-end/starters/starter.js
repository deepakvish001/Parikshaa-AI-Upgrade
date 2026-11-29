const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Move every 0 in a to the end, keeping the other values in their old order.
// Change the array a itself: the code below prints a after the call.
function moveZerosToEnd(a) {
  // TODO: your code here
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
moveZerosToEnd(a);
process.stdout.write(a.join(" ") + "\n");
