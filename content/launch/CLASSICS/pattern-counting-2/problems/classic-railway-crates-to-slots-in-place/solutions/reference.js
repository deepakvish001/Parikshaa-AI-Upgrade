const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The crate in slot i has label v[i] and must go to slot idx[i]. Change v in place.
function rearrange(n, v, idx) {
  for (let i = 0; i < n; i++) {
    while (idx[i] !== i) {
      const t = idx[i];
      const label = v[t];
      v[t] = v[i];
      v[i] = label;
      idx[i] = idx[t];
      idx[t] = t;
    }
  }
}

const n = data[0];
const v = data.slice(1, n + 1);
const idx = data.slice(n + 1);
rearrange(n, v, idx);
console.log(v.join(" "));
