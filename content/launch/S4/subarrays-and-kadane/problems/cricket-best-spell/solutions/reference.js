const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// cur = best total of a block ending on the current over, s = its first over. Totals stay under
// 2 * 10^14, inside the exact range of a JavaScript number (2^53).
let cur = Number(data[1]);
let s = 1;
let best = cur, bl = 1, br = 1;
for (let i = 2; i <= n; i++) {
  const x = Number(data[i]);
  if (cur < 0) { // start fresh at over i, and move s too
    cur = x;
    s = i;
  } else { // cur >= 0: carrying on never hurts, and on a 0 it keeps the earlier start
    cur += x;
  }
  if (cur > best) { // strictly larger: on a tie the earlier block stays
    best = cur;
    bl = s;
    br = i;
  }
}
process.stdout.write(best + " " + bl + " " + br + "\n");
