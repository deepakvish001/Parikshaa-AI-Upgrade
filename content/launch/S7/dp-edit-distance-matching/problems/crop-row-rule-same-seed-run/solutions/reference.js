const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function followsPlan(p, s) {
  const m = s.length;
  let row = new Uint8Array(m + 1);
  row[0] = 1;
  for (const c of p) {
    const next = new Uint8Array(m + 1);
    if (c === "*") {
      next[0] = row[0];
      let run = 0;
      for (let j = 1; j <= m; j++) {
        run = row[j - 1] || (run && j > 1 && s[j - 1] === s[j - 2]) ? 1 : 0;
        next[j] = row[j] || run;
      }
    } else {
      for (let j = 1; j <= m; j++) next[j] = row[j - 1] && (c === "?" || c === s[j - 1]) ? 1 : 0;
    }
    row = next;
  }
  return row[m] === 1;
}

console.log(followsPlan(words[0], words[1]) ? "YES" : "NO");
