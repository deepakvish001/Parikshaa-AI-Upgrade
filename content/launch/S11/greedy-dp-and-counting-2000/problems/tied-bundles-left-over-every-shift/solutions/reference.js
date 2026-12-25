const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalLeft(a) {
  const n = a.length;
  const ends = new Int32Array(n * 48), sums = new Float64Array(n * 48), count = new Int32Array(n);
  const whole = new Float64Array(n + 1);
  let total = 0;
  for (let x = n - 1; x >= 0; x--) {
    let level = a[x], last = x, before = 0, size = 1;
    ends[x * 48] = x;
    for (;;) {
      const y = last + 1;
      if (y === n) {
        whole[x] = before + 1;
        break;
      }
      const step = level - a[y];
      if (step < 0 || step >= count[y]) {
        whole[x] = before + (n - last) + whole[y];
        break;
      }
      const reach = ends[y * 48 + step];
      before += reach - last + sums[y * 48 + step];
      last = reach;
      level++;
      ends[x * 48 + size] = last;
      sums[x * 48 + size++] = before;
    }
    count[x] = size;
    total += whole[x];
  }
  return total;
}

console.log(String(totalLeft(data.slice(1))));
