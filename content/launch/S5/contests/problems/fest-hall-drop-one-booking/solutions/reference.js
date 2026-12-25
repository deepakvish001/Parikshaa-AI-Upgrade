const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// s[i] and e[i] are the times of booking i + 1. Return [length, booking].
function bestCancel(n, T, s, e) {
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => s[a] - s[b]);
  let best = 0;
  let who = 1;
  const offer = (length, booking) => {
    if (length > best || (length === best && booking < who)) {
      best = length;
      who = booking;
    }
  };
  let top = 0;
  let second = 0;
  let owner = -1;
  for (let k = 0; k < n; k++) {
    const i = order[k];
    const after = k + 1 < n ? s[order[k + 1]] : T;
    offer(after - top, i + 1);
    offer(s[i] - top, 1);
    if (owner >= 0) offer(s[i] - second, owner + 1);
    if (e[i] > top) {
      second = top;
      top = e[i];
      owner = i;
    } else if (e[i] > second) {
      second = e[i];
    }
  }
  offer(T - top, 1);
  offer(T - second, owner + 1);
  return [best, who];
}

const n = data[0];
const s = [];
const e = [];
for (let i = 0; i < n; i++) {
  s.push(data[2 + 2 * i]);
  e.push(data[3 + 2 * i]);
}
console.log(bestCancel(n, data[1], s, e).join(" "));
