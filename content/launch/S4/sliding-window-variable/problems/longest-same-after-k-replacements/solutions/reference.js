const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
const s = data[2];
// count[c] = beads of colour c in the window; top = the largest count so far (never goes down).
const count = new Array(26).fill(0);
let top = 0, left = 0, best = 0;
for (let right = 0; right < n; right++) {
  const c = s.charCodeAt(right) - 65;
  count[c]++;
  if (count[c] > top) top = count[c];
  while (right - left + 1 - top > k) { // repaints needed = length - top
    count[s.charCodeAt(left) - 65]--;
    left++;
  }
  if (right - left + 1 > best) best = right - left + 1;
}
process.stdout.write(best + "\n");
