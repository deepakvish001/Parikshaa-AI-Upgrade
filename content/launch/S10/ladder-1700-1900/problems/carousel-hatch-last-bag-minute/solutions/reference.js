const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lastMinute(n, L, k, p) {
  const held = new Map();
  let far = 0;
  for (const stop of p) {
    held.set(stop, (held.get(stop) || 0) + 1);
    if (stop > far) far = stop;
  }
  const place = [...held.keys()];
  const many = [...held.values()];
  let low = n - 1;
  let high = far + n * L;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let extra = 0;
    for (let i = 0; i < place.length; i++) {
      const room = mid >= place[i] ? Math.floor((mid - place[i]) / L) + 1 : 0;
      if (many[i] > room) extra += many[i] - room;
    }
    if (extra <= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

console.log(String(lastMinute(data[0], data[1], data[2], data.slice(3))));
