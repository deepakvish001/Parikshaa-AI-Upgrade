const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);   // jar types, each 1, 2 or 3
let end1 = 0, end2 = 0;
for (const v of a) {
  if (v === 1) end1++;
  if (v === 2) end2++;
}
end2 += end1;   // zone of type 1: 0 .. end1 - 1, type 2: end1 .. end2 - 1, type 3: the rest
// c[x][y]: how many jars of type x + 1 stand in the zone of type y + 1
const c = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
for (let i = 0; i < n; i++) {
  const zone = i < end1 ? 0 : (i < end2 ? 1 : 2);
  c[a[i] - 1][zone]++;
}
let swaps = 0, left = 0;
for (let x = 0; x < 3; x++) {
  for (let y = x + 1; y < 3; y++) {
    const two = Math.min(c[x][y], c[y][x]);
    swaps += two;
    left += c[x][y] + c[y][x] - 2 * two;
  }
}
swaps += 2 * Math.floor(left / 3);
process.stdout.write(String(swaps) + "\n");
