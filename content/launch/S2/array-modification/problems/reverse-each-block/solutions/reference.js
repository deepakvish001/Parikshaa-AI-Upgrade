const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Reverse the boxes a[left..right] in place with two pointers.
function reverseRange(a, left, right) {
  while (left < right) {
    const t = a[left];
    a[left] = a[right];
    a[right] = t;
    left++;
    right--;
  }
}

// Reverse every block of k boxes. The last block may be shorter; it is reversed too.
function reverseBlocks(a, k) {
  const n = a.length;
  for (let start = 0; start < n; start += k) {
    const end = Math.min(start + k, n) - 1;
    reverseRange(a, start, end);
  }
}

const n = Number(data[0]);
const k = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
reverseBlocks(a, k);
process.stdout.write(a.join(" ") + "\n");
