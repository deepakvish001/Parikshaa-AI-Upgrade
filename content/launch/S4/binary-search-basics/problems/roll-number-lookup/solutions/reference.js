const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const r = new Array(n);
for (let i = 0; i < n; i++) r[i] = Number(data[2 + i]);
const out = [];
for (let k = 0; k < q; k++) {
  const x = Number(data[2 + n + k]);
  let lo = 0;
  let hi = n - 1; // the roll, if it is here, sits in seats lo..hi (0-based)
  let pos = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (r[mid] === x) {
      pos = mid + 1;
      break;
    }
    if (r[mid] < x) lo = mid + 1;
    else hi = mid - 1;
  }
  out.push(pos);
}
process.stdout.write(out.join("\n") + "\n");
