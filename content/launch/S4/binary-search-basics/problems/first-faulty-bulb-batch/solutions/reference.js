const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + 2 * k]);
  const s = data[2 + 2 * k];
  let lo = 0;
  let hi = n - 1;
  let ans = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (s[mid] === "B") {
      ans = mid; // the first B is here or to the left
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  out.push(ans >= 0 ? ans + 1 : -1);
}
process.stdout.write(out.join("\n") + "\n");
