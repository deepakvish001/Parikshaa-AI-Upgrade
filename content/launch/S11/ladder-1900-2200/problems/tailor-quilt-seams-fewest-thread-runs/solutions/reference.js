const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function minThreads(n, S, p, w) {
  const pieces = Array.from({ length: n + 1 }, () => []);
  let threads = 0;
  function pairs(items, skip) {
    let low = 0, high = items.length - 1, made = 0;
    while (true) {
      if (low === skip) low++;
      if (high === skip) high--;
      if (low >= high) return made;
      if (items[low] + items[high] <= S) {
        made++;
        low++;
      }
      high--;
    }
  }
  for (let v = n; v >= 1; v--) {
    const items = pieces[v].sort((x, y) => x - y);
    const size = items.length;
    const most = pairs(items, -1);
    let up = 0;
    if (v > 1 && size && pairs(items, size - 1) === most) {
      let low = 0, high = size - 1;
      while (low < high) {
        const mid = (low + high) >> 1;
        if (pairs(items, mid) === most) high = mid;
        else low = mid + 1;
      }
      up = items[low];
      threads += size - 1 - most;
    } else {
      threads += size - most;
    }
    if (v > 1) {
      let length = up + w[v];
      if (length > S) {
        threads++;
        length = w[v];
      }
      pieces[p[v]].push(length);
    }
  }
  return threads;
}

const [n, S] = data;
const p = [0, 0], w = [0, 0];
for (let i = 2; i < data.length; i += 2) {
  p.push(data[i]);
  w.push(data[i + 1]);
}
console.log(String(minThreads(n, S, p, w)));
