const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [tank number from 1, litres left in it] for the k-th litre.
function kthLitre(a, k) {
  const above = (h) => {
    let total = 0;
    for (const x of a) if (x > h) total += x - h;
    return total;
  };
  let low = 1;
  let high = 1;
  for (const x of a) if (x > high) high = x;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (above(mid) < k) high = mid;
    else low = mid + 1;
  }
  let rest = k - above(low);
  for (let i = 0; i < a.length; i++) {
    if (a[i] >= low && --rest === 0) return [i + 1, low - 1];
  }
  return [0, 0];
}

console.log(kthLitre(data.slice(2), data[1]).join(" "));
