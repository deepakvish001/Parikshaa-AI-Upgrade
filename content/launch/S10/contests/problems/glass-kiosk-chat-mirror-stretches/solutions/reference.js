const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function flipped(c) {
  const table = { b: "d", d: "b", p: "q", q: "p", i: "i", l: "l", o: "o", v: "v", w: "w", x: "x" };
  return Object.prototype.hasOwnProperty.call(table, c) ? table[c] : "#";
}

function countMirror(s) {
  const n = s.length;
  const flip = Array.from(s, flipped);
  let total = 0;
  for (let even = 0; even < 2; even++) {
    const radius = new Int32Array(n);
    let left = 0;
    let right = -1;
    for (let i = 0; i < n; i++) {
      if (!even && flip[i] !== s[i]) continue;
      let k = 1 - even;
      if (i <= right) k = Math.max(k, Math.min(radius[left + right - i + even], right - i + 1));
      while (i + k < n && i - k - even >= 0 && flip[i + k] === s[i - k - even]) k++;
      radius[i] = k;
      total += k;
      if (i + k - 1 > right) {
        left = i - k + 1 - even;
        right = i + k - 1;
      }
    }
  }
  return total;
}

console.log(String(countMirror(data[0])));
