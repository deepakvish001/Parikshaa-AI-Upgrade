const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function longestFeast(a, b) {
  const m = b.length;
  let sweet = new Int32Array(m + 1), salty = new Int32Array(m + 1);
  for (const c of a) {
    const ns = sweet.slice(), nt = salty.slice();
    const isSweet = c >= "A" && c <= "Z";
    for (let j = 1; j <= m; j++) {
      ns[j] = Math.max(ns[j], ns[j - 1]);
      nt[j] = Math.max(nt[j], nt[j - 1]);
      if (b[j - 1] === c) {
        if (isSweet) ns[j] = Math.max(ns[j], salty[j - 1] + 1);
        else nt[j] = Math.max(nt[j], sweet[j - 1] + 1);
      }
    }
    sweet = ns;
    salty = nt;
  }
  return Math.max(sweet[m], salty[m]);
}

console.log(longestFeast(data[0], data[1]));
