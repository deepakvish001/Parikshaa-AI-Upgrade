const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestStamps(s, w) {
  const n = s.length;
  const t = "#" + s.split("").join("#") + "#";
  const m = t.length;
  const d = new Int32Array(m);
  const reach = new Int32Array(n + 1);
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
    let width = k;
    if (width > w) width = w - ((k - w) % 2);
    const start = (i - width) >> 1;
    reach[start] = Math.max(reach[start], start + width);
  }
  let stamps = 0;
  let done = 0;
  let far = 0;
  for (let x = 0; x < n; x++) {
    far = Math.max(far, reach[x]);
    if (x === done) {
      done = far;
      stamps++;
    }
  }
  return stamps;
}

console.log(fewestStamps(data[0], Number(data[1])));
