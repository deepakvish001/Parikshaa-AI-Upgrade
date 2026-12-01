// Two pointers over a window whose sum stays at most B. Every sum here is at most
// 2 * 10^5 * 10^9 = 2 * 10^14, below 2^53, so plain Numbers are exact (no BigInt needed).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const t = Number(data[p++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[p++]);
  const B = Number(data[p++]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[p++]);
  let left = 0, s = 0, best = 0, cnt = 0;
  for (let right = 0; right < n; right++) {
    s += a[right];
    while (s > B) s -= a[left++];
    const length = right - left + 1;
    if (length > best) {
      best = length;
      cnt = 1;
    } else if (length === best && length > 0) {
      cnt++;
    }
  }
  out.push(`${best} ${cnt}`);
}
process.stdout.write(out.join("\n") + "\n");
