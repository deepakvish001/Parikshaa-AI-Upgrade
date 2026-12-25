const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastSteam(start, pos, loss) {
  const n = pos.length;
  const total = [0];
  for (const w of loss) total.push(total[total.length - 1] + w);
  const whole = total[n];
  let after = 0;
  while (after < n && pos[after] < start) after++;
  const from = after < n && pos[after] === start ? after : after - 1;
  const left = pos.map((p, i) => (i >= from && i <= after ? (Math.abs(p - start) + 1) * whole : 1e18));
  const right = left.slice();
  for (let size = 2; size <= n; size++) {
    for (let i = 0; i + size <= n; i++) {
      const j = i + size - 1;
      let rest = whole - (total[j + 1] - total[i + 1]);
      const nl = Math.min(left[i + 1] + (pos[i + 1] - pos[i] + 1) * rest, right[i + 1] + (pos[j] - pos[i] + 1) * rest);
      rest = whole - (total[j] - total[i]);
      const nr = Math.min(right[i] + (pos[j] - pos[j - 1] + 1) * rest, left[i] + (pos[j] - pos[i] + 1) * rest);
      left[i] = nl;
      right[i] = nr;
    }
  }
  return Math.min(left[0], right[0]);
}

const n = data[0], start = data[1];
const pos = [], loss = [];
for (let i = 0; i < n; i++) {
  pos.push(data[2 + 2 * i]);
  loss.push(data[3 + 2 * i]);
}
console.log(String(leastSteam(start, pos, loss)));
