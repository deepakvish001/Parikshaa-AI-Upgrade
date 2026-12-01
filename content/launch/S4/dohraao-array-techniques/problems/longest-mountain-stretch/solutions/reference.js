const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);
const n = Number(data[0]);
const h = new Array(n);
for (let i = 0; i < n; i++) h[i] = Number(data[1 + i]);
// up[i]: strict climbs ending at i; down[i]: strict drops starting at i.
const up = new Int32Array(n);
for (let i = 1; i < n; i++) if (h[i] > h[i - 1]) up[i] = up[i - 1] + 1;
const down = new Int32Array(n);
for (let i = n - 2; i >= 0; i--) if (h[i] > h[i + 1]) down[i] = down[i + 1] + 1;
let best = 0;
for (let i = 0; i < n; i++) {
  if (up[i] > 0 && down[i] > 0) { // a peak
    const length = up[i] + down[i] + 1;
    if (length > best) best = length;
  }
}
process.stdout.write(best + "\n");
