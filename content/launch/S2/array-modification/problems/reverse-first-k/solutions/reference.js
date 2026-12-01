const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Reverse boxes 0 to k - 1 in place; boxes k to n - 1 do not move.
function reverseFirstK(a, k) {
  let left = 0;
  let right = k - 1;
  while (left < right) {
    const tmp = a[left];
    a[left] = a[right];
    a[right] = tmp;
    left++;
    right--;
  }
}

const n = Number(data[0]);
const k = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
reverseFirstK(a, k);
process.stdout.write(a.join(" ") + "\n");
