const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Keys are (distance, position). Distances reach 3 * 10^9, still exact in a JavaScript Number.
function cmp(d, p, i, vd, vp) {
  if (d[i] !== vd) return d[i] < vd ? -1 : 1;
  return p[i] - vp;
}

// Quickselect on keys stored in the parallel arrays d and p: afterwards index idx holds the key
// that sorting would put there. Random pivot, three-way partition.
function selectKey(d, p, idx) {
  let lo = 0, hi = d.length - 1;
  const sw = (i, j) => {
    let t = d[i]; d[i] = d[j]; d[j] = t;
    t = p[i]; p[i] = p[j]; p[j] = t;
  };
  while (lo < hi) {
    const r = lo + Math.floor(Math.random() * (hi - lo + 1));
    const vd = d[r], vp = p[r];
    let lt = lo, i = lo, gt = hi;
    while (i <= gt) {
      const c = cmp(d, p, i, vd, vp);
      if (c < 0) sw(lt++, i++);
      else if (c > 0) sw(i, gt--);
      else i++;
    }
    if (idx < lt) hi = lt - 1;
    else if (idx <= gt) return;
    else lo = gt + 1;
  }
}

// The k stalls nearest to home h, ordered by (distance, position).
function closestK(pos, h, k) {
  const n = pos.length;
  const d = new Float64Array(n), p = Int32Array.from(pos);
  for (let i = 0; i < n; i++) d[i] = Math.abs(pos[i] - h);
  selectKey(d, p, k - 1);
  const ord = [];
  for (let i = 0; i < k; i++) ord.push(i);
  ord.sort((x, y) => (d[x] !== d[y] ? d[x] - d[y] : p[x] - p[y])); // sort only the k chosen keys
  return ord.map((i) => p[i]);
}

const n = data[0], h = data[1], k = data[2];
const pos = data.slice(3, 3 + n);
process.stdout.write(closestK(pos, h, k).join(" ") + "\n");
