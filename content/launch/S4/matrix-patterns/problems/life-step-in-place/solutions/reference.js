const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]), m = Number(data[1]), t = Number(data[2]);
const g = new Int32Array(n * m);   // g[i * m + j]: bit 0 = tonight, bit 1 = tomorrow
for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) g[i * m + j] = data[3 + i].charCodeAt(j) - 48;
for (let night = 0; night < t; night++) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      let lit = 0;
      for (let a = Math.max(0, i - 1); a <= Math.min(n - 1, i + 1); a++)
        for (let b = Math.max(0, j - 1); b <= Math.min(m - 1, j + 1); b++)
          if ((a !== i || b !== j) && (g[a * m + b] & 1)) lit++;
      const on = (g[i * m + j] & 1) ? (lit >= 2 && lit <= 4) : (lit === 3);
      if (on) g[i * m + j] |= 2;
    }
  }
  for (let x = 0; x < n * m; x++) g[x] >>= 1;
}
const out = [];
for (let i = 0; i < n; i++) {
  let s = "";
  for (let j = 0; j < m; j++) s += g[i * m + j];
  out.push(s);
}
process.stdout.write(out.join("\n") + "\n");
