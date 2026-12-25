const s = require("fs").readFileSync(0, "utf8").trim();

function wheelReadings(s) {
  const n = s.length;
  const t = "#" + (s + s).split("").join("#") + "#";
  const m = t.length;
  const d = new Int32Array(m);
  let left = 0;
  let right = -1;
  for (let i = 0; i < m; i++) {
    let k = i > right ? 0 : Math.min(d[left + right - i], right - i);
    while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] === t[i + k + 1]) k++;
    d[i] = k;
    if (i + k > right) {
      left = i - k;
      right = i + k;
    }
  }
  let total = 0;
  for (let i = n; i < 3 * n; i++) {
    let length = d[i];
    if (length > n) length = n - ((d[i] - n) % 2);
    total += (length + 1) >> 1;
  }
  return total;
}

console.log(String(wheelReadings(s)));
