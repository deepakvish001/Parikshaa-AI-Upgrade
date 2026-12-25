const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bySize(items) {
  const groups = [[0]];
  for (let i = 0; i < items.length; i++) groups.push([]);
  for (const x of items)
    for (let c = items.length - 1; c >= 0; c--)
      for (const s of groups[c]) groups[c + 1].push(s + x);
  return groups.map((g) => Float64Array.from(g).sort());
}

function below(a, x) {
  let l = 0, r = a.length;
  while (l < r) {
    const mid = (l + r) >> 1;
    if (a[mid] < x) l = mid + 1;
    else r = mid;
  }
  return l;
}

function countHampers(price, k, lo, hi) {
  const half = price.length >> 1;
  const left = bySize(price.slice(0, half));
  const right = bySize(price.slice(half));
  let total = 0;
  for (let c = 0; c < left.length; c++) {
    if (k - c < 0 || k - c >= right.length) continue;
    for (const s of left[c]) total += below(right[k - c], hi - s + 1) - below(right[k - c], lo - s);
  }
  return total;
}

const [n, k, lo, hi] = data;
console.log(String(countHampers(data.slice(4), k, lo, hi)));
