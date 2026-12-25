const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the load of day i + 1; question j covers days ls[j]..rs[j] with floor fs[j].
function demandBills(a, ls, rs, fs) {
  const n = a.length;
  const asked = Array.from({ length: n + 1 }, () => []);
  ls.forEach((l, j) => asked[l].push(j));
  const day = new Int32Array(n);
  const load = new Int32Array(n);
  const run = new Float64Array(n);
  const answer = new Array(ls.length).fill(0);
  let size = 0;
  for (let l = n; l >= 1; l--) {
    const x = a[l - 1];
    while (size > 0 && load[size - 1] <= x) size--;
    const end = size > 0 ? day[size - 1] : n + 1;
    run[size] = (size > 0 ? run[size - 1] : 0) + x * (end - l);
    day[size] = l;
    load[size] = x;
    size++;
    for (const j of asked[l]) {
      const r = rs[j];
      const f = fs[j];
      let lo = 0;
      let hi = size - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (day[mid] <= r) hi = mid;
        else lo = mid + 1;
      }
      const k = lo;
      lo = 0;
      hi = size;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (load[mid] > f) lo = mid + 1;
        else hi = mid;
      }
      const up = lo - 1;
      if (up < 0 || day[up] > r) answer[j] = f * (r - l + 1);
      else answer[j] = f * (day[up] - l) + run[up] - run[k] + load[k] * (r - day[k] + 1);
    }
  }
  return answer;
}

const [n, q] = data;
const rest = data.slice(2 + n);
const ls = [];
const rs = [];
const fs = [];
for (let i = 0; i < q; i++) {
  ls.push(rest[3 * i]);
  rs.push(rest[3 * i + 1]);
  fs.push(rest[3 * i + 2]);
}
console.log(demandBills(data.slice(2, 2 + n), ls, rs, fs).join("\n"));
