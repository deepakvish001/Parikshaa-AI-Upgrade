const s = require("fs").readFileSync(0, "utf8").trim();

function mirrorPieces(s) {
  const from = "ilovwxbdpq#";
  const to = "ilovwxdbqp#";
  const flip = {};
  for (let j = 0; j < from.length; j++) flip[from[j]] = to[j];
  const t = "#" + s.split("").join("#") + "#";
  const m = t.length;
  const d = new Int32Array(m).fill(-1);
  let left = 0;
  let right = -1;
  let total = 0;
  for (let i = 0; i < m; i++) {
    if (flip[t[i]] === t[i]) {
      let k = i > right ? 0 : Math.min(d[left + right - i], right - i);
      while (i - k - 1 >= 0 && i + k + 1 < m && flip[t[i - k - 1]] === t[i + k + 1]) k++;
      d[i] = k;
      if (i + k > right) {
        left = i - k;
        right = i + k;
      }
    }
    total += (d[i] + 1) >> 1;
  }
  return total;
}

console.log(String(mirrorPieces(s)));
