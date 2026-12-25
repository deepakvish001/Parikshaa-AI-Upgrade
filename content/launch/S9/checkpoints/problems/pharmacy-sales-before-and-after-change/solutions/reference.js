const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the codes. Return [smallest difference, number of moments with it].
function calmest(n, w, a) {
  const d = new Int32Array(100005);
  let extra = 0;
  const change = (code, by) => {
    const old = d[code];
    d[code] = old + by;
    extra += Math.max(old + by, 0) - Math.max(old, 0);
  };
  for (let i = 0; i < w; i++) {
    change(a[i], -1);
    change(a[i + w], 1);
  }
  let best = extra;
  let times = 1;
  for (let p = w + 1; p <= n - w; p++) {
    change(a[p - w - 1], 1);
    change(a[p - 1], -2);
    change(a[p + w - 1], 1);
    if (extra < best) {
      best = extra;
      times = 1;
    } else if (extra === best) {
      times++;
    }
  }
  return [best, times];
}

const n = data[0];
const w = data[1];
console.log(calmest(n, w, data.slice(2, 2 + n)).join(" "));
