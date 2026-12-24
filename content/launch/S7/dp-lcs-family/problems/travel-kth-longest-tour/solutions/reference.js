const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function kthTour(a, b, k) {
  const n = a.length;
  const m = b.length;
  const cap = 2000000000000;
  const places = (s) => {
    const t = new Array(s.length + 1);
    t[s.length] = new Int32Array(26).fill(-1);
    for (let i = s.length - 1; i >= 0; i--) {
      t[i] = t[i + 1].slice();
      t[i][s.charCodeAt(i) - 97] = i;
    }
    return t;
  };
  const na = places(a);
  const nb = places(b);
  const len = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      len[i][j] = a[i] === b[j] ? len[i + 1][j + 1] + 1 : Math.max(len[i + 1][j], len[i][j + 1]);
  const ways = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      if (!len[i][j]) continue;
      let total = 0;
      for (let c = 0; c < 26; c++) {
        const p = na[i][c];
        const q = nb[j][c];
        if (p >= 0 && q >= 0 && len[p + 1][q + 1] + 1 === len[i][j]) total += ways[p + 1][q + 1];
      }
      ways[i][j] = Math.min(total, cap);
    }
  }
  if (len[0][0] === 0 || k > ways[0][0]) return "-1";
  let tour = "";
  let i = 0;
  let j = 0;
  while (len[i][j]) {
    for (let c = 0; c < 26; c++) {
      const p = na[i][c];
      const q = nb[j][c];
      if (p < 0 || q < 0 || len[p + 1][q + 1] + 1 !== len[i][j]) continue;
      if (k > ways[p + 1][q + 1]) {
        k -= ways[p + 1][q + 1];
      } else {
        tour += String.fromCharCode(97 + c);
        i = p + 1;
        j = q + 1;
        break;
      }
    }
  }
  return tour;
}

console.log(kthTour(data[0], data[1], Number(data[2])));
