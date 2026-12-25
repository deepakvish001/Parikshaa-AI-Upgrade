const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [m, codes]: codes holds n arrays of nights, numbered from 1.
function nightSignals(n, k) {
  let m = 0;
  while (true) {
    m++;
    let need = n;
    let cost = 0;
    let many = 1;
    for (let w = 1; w <= m && need; w++) {
      many = (many * (m - w + 1)) / w;
      const take = Math.min(many, need);
      need -= take;
      cost += take * w;
    }
    if (!need && cost <= m * k) break;
  }
  const codes = [];
  let left = n;
  let many = 1;
  for (let w = 1; left; w++) {
    many = (many * (m - w + 1)) / w;
    let r = Math.min(many, left);
    left -= r;
    if (w === m) {
      codes.push(Array.from({ length: m }, (_, d) => d + 1));
      continue;
    }
    const base = Array.from({ length: w }, (_, j) => j);
    while (r) {
      let i = w - 1;
      while (i > 0 && base[i] === m - w + i) i--;
      if (i === 0) break;
      base[i]++;
      for (let j = i + 1; j < w; j++) base[j] = base[j - 1] + 1;
      let size = m;
      let smallest = true;
      for (let first = 1; first < w; first++) {
        let order = 0;
        for (let j = 0; j < w && !order; j++) order = ((base[(first + j) % w] - base[first] + m) % m) - base[j];
        if (order < 0) {
          smallest = false;
          break;
        }
        if (order === 0) {
          size = base[first];
          break;
        }
      }
      if (!smallest) continue;
      if (size > r) break;
      for (let t = 0; t < size; t++) codes.push(base.map((b) => ((b + t) % m) + 1));
      r -= size;
    }
    let a = m;
    let b = w;
    while (b) [a, b] = [b, a % b];
    for (let j = 0; j < r; j++) {
      const t = (j * w + Math.floor(j / (m / a))) % m;
      codes.push(Array.from({ length: w }, (_, d) => ((t + d) % m) + 1));
    }
  }
  return [m, codes];
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  const [m, codes] = nightSignals(data[1 + 2 * i], data[2 + 2 * i]);
  out.push(String(m));
  for (const c of codes) out.push(c.length + " " + c.join(" "));
}
console.log(out.join("\n"));
