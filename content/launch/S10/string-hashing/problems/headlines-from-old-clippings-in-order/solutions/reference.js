const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const P = 2147483647;
const mulmod = (a, b) => (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;

// headlines[i] is a list of [l, r] pairs. Return the headline numbers in sorted order.
function sortHeadlines(page, headlines) {
  const n = page.length;
  const base = 500 + Math.floor(Math.random() * (P - 1000));
  const value = [0];
  const pw = [1];
  for (let i = 0; i < n; i++) {
    value.push((mulmod(value[i], base) + page.charCodeAt(i)) % P);
    pw.push(mulmod(pw[i], base));
  }
  const same = (x, y, len) =>
    (value[x + len] + P - mulmod(value[x], pw[len])) % P === (value[y + len] + P - mulmod(value[y], pw[len])) % P;
  const compare = (a, b) => {
    const first = headlines[a];
    const second = headlines[b];
    let i = 0;
    let j = 0;
    let x = first[0][0] - 1;
    let xe = first[0][1];
    let y = second[0][0] - 1;
    let ye = second[0][1];
    while (true) {
      const len = Math.min(xe - x, ye - y);
      if (!same(x, y, len)) {
        let lo = 0;
        let hi = len - 1;
        while (lo < hi) {
          const mid = (lo + hi + 1) >> 1;
          if (same(x, y, mid)) lo = mid;
          else hi = mid - 1;
        }
        return page[x + lo] < page[y + lo] ? -1 : 1;
      }
      x += len;
      y += len;
      if (x === xe && ++i < first.length) [x, xe] = [first[i][0] - 1, first[i][1]];
      if (y === ye && ++j < second.length) [y, ye] = [second[j][0] - 1, second[j][1]];
      if (i === first.length || j === second.length) break;
    }
    if (i === first.length && j === second.length) return a - b;
    return i === first.length ? -1 : 1;
  };
  return headlines.map((_, i) => i).sort(compare).map((k) => k + 1);
}

let at = 3;
const headlines = [];
for (let i = 0; i < Number(data[1]); i++) {
  const t = Number(data[at++]);
  const list = [];
  for (let k = 0; k < t; k++, at += 2) list.push([Number(data[at]), Number(data[at + 1])]);
  headlines.push(list);
}
console.log(sortHeadlines(data[2], headlines).join(" "));
