const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function both(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}
function soloSeconds(T, period) {
  const k = period.length;
  const common = new Array(1 << k).fill(1);
  const size = new Int32Array(1 << k);
  let total = 0;
  for (let mask = 1; mask < 1 << k; mask++) {
    const low = 31 - Math.clz32(mask & -mask);
    const rest = mask & (mask - 1);
    size[mask] = size[rest] + 1;
    const step = common[rest] / both(common[rest], period[low]);
    common[mask] = step > Math.floor(T / period[low]) ? T + 1 : step * period[low];
    const weight = size[mask] % 2 === 1 ? size[mask] : -size[mask];
    total += weight * Math.floor(T / common[mask]);
  }
  return total;
}

const k = data[0];
console.log(String(soloSeconds(data[1], data.slice(2, 2 + k))));
