const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the k-th ticket (a string) for every k in ks (BigInt).
function kthTickets(d, ks) {
  const LIMIT = 10n ** 18n;
  const cap = (x) => (x > LIMIT ? LIMIT : x);
  const ways = [new Array(10).fill(1n)];
  for (let r = 1; r < 130; r++) {
    const row = [];
    for (let c = 0; c < 10; c++) {
      let s = 0n;
      for (let e = 0; e < 10; e++) if (Math.abs(c - e) >= d) s += ways[r - 1][e];
      row.push(cap(s));
    }
    ways.push(row);
  }
  return ks.map((start) => {
    let k = start;
    let length = 1;
    while (true) {
      let total = 0n;
      for (let c = 1; c < 10; c++) total += ways[length - 1][c];
      total = cap(total);
      if (k <= total) break;
      k -= total;
      length++;
    }
    const out = [];
    for (let r = length - 1; r >= 0; r--)
      for (let c = 0; c < 10; c++) {
        if ((out.length === 0 && c === 0) || (out.length > 0 && Math.abs(c - out[out.length - 1]) < d)) continue;
        if (k > ways[r][c]) {
          k -= ways[r][c];
        } else {
          out.push(c);
          break;
        }
      }
    return out.join("");
  });
}

const d = Number(data[0]);
const ks = data.slice(2).map((x) => BigInt(x));
console.log(kthTickets(d, ks).join("\n"));
