const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Reverse a in place: swap the two ends, then walk both indexes inwards.
function reverseShelf(a) {
  let left = 0;
  let right = a.length - 1;
  while (left < right) {
    const tmp = a[left];
    a[left] = a[right];
    a[right] = tmp;
    left++;
    right--;
  }
}

let pos = 0;
let t = Number(data[pos++]);
const out = [];
while (t-- > 0) {
  const n = Number(data[pos++]);
  const a = [];
  for (let i = 0; i < n; i++) a.push(Number(data[pos++]));
  reverseShelf(a);
  out.push(a.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
