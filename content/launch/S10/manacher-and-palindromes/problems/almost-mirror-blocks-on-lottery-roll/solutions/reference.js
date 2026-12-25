const s = require("fs").readFileSync(0, "utf8").trim();

function almostLucky(s) {
  const n = s.length;
  const back = s.split("").reverse().join("");
  const t = "#" + s.split("").join("#") + "#";
  const m = t.length;
  const d = new Int32Array(m);
  let left = 0;
  let right = -1;
  let total = 0;
  for (let i = 0; i < m; i++) {
    let k = i > right ? 0 : Math.min(d[left + right - i], right - i);
    while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] === t[i + k + 1]) k++;
    d[i] = k;
    if (i + k > right) {
      left = i - k;
      right = i + k;
    }
    const a = (i - k) >> 1;
    const b = a + k;
    total += (k + 1) >> 1;
    if (a > 0 && b < n) {
      let more = 0;
      let high = Math.min(a - 1, n - b - 1);
      const x = b + 1;
      const y = n - a + 1;
      if (high > 0 && s[x] === back[y]) {
        more = 1;
        while (more < high) {
          const mid = (more + high + 1) >> 1;
          if (s.substring(x + more, x + mid) === back.substring(y + more, y + mid)) more = mid;
          else high = mid - 1;
        }
      }
      total += 1 + more;
    }
  }
  return total;
}

console.log(String(almostLucky(s)));
