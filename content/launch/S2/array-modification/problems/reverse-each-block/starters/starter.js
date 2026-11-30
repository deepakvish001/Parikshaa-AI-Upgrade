const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Reverse the boxes a[left..right] in place: swap the two ends and walk inwards.
function reverseRange(a, left, right) {
  // TODO: your code here
}

// Reverse every block of k boxes of a, in place. The last block may be shorter
// and must be reversed too. Tip: call reverseRange once per block.
function reverseBlocks(a, k) {
  // TODO: your code here
}

const n = Number(data[0]);
const k = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
reverseBlocks(a, k);
process.stdout.write(a.join(" ") + "\n");
