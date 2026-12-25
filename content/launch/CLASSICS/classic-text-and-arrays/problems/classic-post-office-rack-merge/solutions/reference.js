const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rack has size m + n; change it in place.
function mergeBundles(rack, m, bundle, n) {
  let i = m - 1, j = n - 1, slot = m + n - 1;
  while (j >= 0) {
    if (i >= 0 && rack[i] > bundle[j]) rack[slot] = rack[i--];
    else rack[slot] = bundle[j--];
    slot--;
  }
}

const m = data[0], n = data[1];
const rack = data.slice(2, 2 + m).concat(new Array(n).fill(0));
const bundle = data.slice(2 + m);
mergeBundles(rack, m, bundle, n);
console.log(rack.join(" "));
