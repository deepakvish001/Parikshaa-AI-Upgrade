const s = require("fs").readFileSync(0, "utf8").trim();

function busiestBox(s) {
  const n = s.length;
  const t = "#" + s.split("").join("#") + "#";
  const m = t.length;
  const d = new Int32Array(m);
  const change = new Float64Array(n + 3);
  let left = 0;
  let right = -1;
  for (let i = 0; i < m; i++) {
    let k = i > right ? 0 : Math.min(d[left + right - i], right - i);
    while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] === t[i + k + 1]) k++;
    d[i] = k;
    if (i + k > right) {
      left = i - k;
      right = i + k;
    }
    const first = (i - k) >> 1;
    const last = first + k - 1;
    const half = (k + 1) >> 1;
    change[first] += 1;
    change[first + half] -= 1;
    change[last - half + 2] -= 1;
    change[last + 2] += 1;
  }
  let slope = 0;
  let load = 0;
  let best = 0;
  let boxes = 0;
  for (let x = 0; x < n; x++) {
    slope += change[x];
    load += slope;
    if (load > best) {
      best = load;
      boxes = 0;
    }
    if (load === best) boxes++;
  }
  return [best, boxes];
}

console.log(busiestBox(s).join(" "));
