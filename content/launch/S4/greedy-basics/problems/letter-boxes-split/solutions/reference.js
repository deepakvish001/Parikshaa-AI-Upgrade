const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];
// last[c] = the last position where letter c appears
const last = new Int32Array(26);
for (let i = 0; i < n; i++) last[s.charCodeAt(i) - 97] = i;
const sizes = [];
let start = 0, reach = 0;
for (let i = 0; i < n; i++) {
  reach = Math.max(reach, last[s.charCodeAt(i) - 97]);
  if (i === reach) {
    sizes.push(reach - start + 1);
    start = i + 1;
  }
}
process.stdout.write(sizes.length + "\n" + sizes.join(" ") + "\n");
