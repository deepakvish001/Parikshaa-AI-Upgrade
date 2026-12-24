const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// offers holds [l, r, d]. Return [number of loss items, first loss item or 0].
function lossItems(margin, offers) {
  const n = margin.length;
  const change = new Array(n + 2).fill(0);
  for (const [l, r, d] of offers) {
    change[l] += d;
    change[r + 1] -= d;
  }
  let cut = 0, lost = 0, first = 0;
  for (let item = 1; item <= n; item++) {
    cut += change[item];
    if (cut > margin[item - 1]) {
      lost++;
      if (first === 0) first = item;
    }
  }
  return [lost, first];
}

const n = data[0], q = data[1];
const margin = data.slice(2, 2 + n);
const offers = [];
for (let i = 0; i < q; i++) offers.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(lossItems(margin, offers).join(" "));
