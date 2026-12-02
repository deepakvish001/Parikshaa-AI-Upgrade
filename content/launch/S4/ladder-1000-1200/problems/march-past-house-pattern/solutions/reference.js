const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
const s = data[2];
const pat = "AJP";
let best = k;
// child i (0-based) faces pat[(i + o) % 3]
for (let o = 0; o < 3; o++) {
  let cnt = 0;
  for (let i = 0; i < n; i++) {
    if (s[i] !== pat[(i + o) % 3]) cnt++;
    if (i >= k && s[i - k] !== pat[(i - k + o) % 3]) cnt--;
    if (i >= k - 1 && cnt < best) best = cnt;
  }
}
process.stdout.write(best + "\n");
