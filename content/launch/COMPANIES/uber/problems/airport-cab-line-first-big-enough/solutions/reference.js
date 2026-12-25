const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// events holds [kind, value]. Return one string for each "R" event.
function dispatch(seats, events) {
  const total = seats.length + events.length;
  let size = 1;
  while (size < total) size *= 2;
  const mx = new Int32Array(2 * size);
  const cnt = new Int32Array(2 * size);
  const place = new Int32Array(total + 1).fill(-1);
  const who = new Int32Array(size);
  const put = (p, value) => {
    let i = size + p;
    mx[i] = value;
    cnt[i] = value ? 1 : 0;
    for (i >>= 1; i; i >>= 1) {
      mx[i] = Math.max(mx[2 * i], mx[2 * i + 1]);
      cnt[i] = cnt[2 * i] + cnt[2 * i + 1];
    }
  };
  let used = 0;
  let number = 0;
  for (const value of seats) {
    place[++number] = used;
    who[used] = number;
    put(used++, value);
  }
  const out = [];
  for (const [kind, x] of events) {
    if (kind === "J") {
      place[++number] = used;
      who[used] = number;
      put(used++, x);
    } else if (kind === "L") {
      if (x <= number && place[x] >= 0) {
        put(place[x], 0);
        place[x] = -1;
      }
    } else if (mx[1] < x) {
      out.push("-1");
    } else {
      let i = 1;
      let ahead = 0;
      while (i < size) {
        i *= 2;
        if (mx[i] < x) {
          ahead += cnt[i];
          i++;
        }
      }
      const p = i - size;
      const cab = who[p];
      const value = mx[i];
      out.push(cab + " " + ahead);
      put(p, 0);
      place[cab] = used;
      who[used] = cab;
      put(used++, value);
    }
  }
  return out;
}

const n = Number(data[0]);
const q = Number(data[1]);
const seats = data.slice(2, 2 + n).map(Number);
const events = [];
for (let i = 0; i < q; i++) events.push([data[2 + n + 2 * i], Number(data[3 + n + 2 * i])]);
console.log(dispatch(seats, events).join("\n"));
