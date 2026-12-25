const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// shifts[i] = [s, e]. Return [first minute, length].
function weakStretch(m, k, shifts) {
  const events = [m * 4 + 1];
  for (const [s, e] of shifts) {
    events.push(s * 4 + 2);
    if (s < e) events.push(e * 4);
    else events.push(m * 4, 2, e * 4);
  }
  const sorted = Float64Array.from(events).sort();
  const weak = [];
  let guards = 0;
  let prev = 0;
  for (const event of sorted) {
    const at = Math.floor(event / 4);
    if (at > prev && guards < k) {
      if (weak.length && weak[weak.length - 1][1] === prev) weak[weak.length - 1][1] = at;
      else weak.push([prev, at]);
    }
    prev = at;
    guards += (event % 4) - 1;
  }
  const count = weak.length;
  const joined = count > 1 && weak[0][0] === 0 && weak[count - 1][1] === m;
  let start = -1;
  let length = 0;
  for (let i = joined ? 1 : 0; i < count; i++) {
    let len = weak[i][1] - weak[i][0];
    if (joined && i === count - 1) len += weak[0][1];
    if (len > length) {
      length = len;
      start = weak[i][0];
    }
  }
  return [start, length];
}

const [m, k, n] = data;
const shifts = [];
for (let i = 0; i < n; i++) shifts.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(weakStretch(m, k, shifts).join(" "));
