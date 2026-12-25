const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// An event is [type, a, b] as in the input, trays counted from 1. Return the stops of each walk.
function countStops(values, events) {
  const value = Int32Array.from(values);
  const n = value.length;
  const width = Math.floor(Math.sqrt(n)) + 1;
  const chains = new Array(Math.floor((n - 1) / width) + 1);
  const rebuild = (k) => {
    const chain = [];
    let best = 0;
    for (let i = k * width; i < Math.min(n, (k + 1) * width); i++) {
      if (value[i] > best) {
        best = value[i];
        chain.push(best);
      }
    }
    chains[k] = chain;
  };
  for (let k = 0; k < chains.length; k++) rebuild(k);
  const out = [];
  let top = 0, stops = 0;
  const scan = (from, to) => {
    for (let i = from; i < to; i++) {
      if (value[i] > top) {
        top = value[i];
        stops++;
      }
    }
  };
  for (const [t, a, b] of events) {
    if (t === 1) {
      value[a - 1] = b;
      rebuild(Math.floor((a - 1) / width));
    } else {
      const low = a - 1, high = b - 1;
      const first = Math.floor(low / width), last = Math.floor(high / width);
      top = 0;
      stops = 0;
      scan(low, first === last ? high + 1 : (first + 1) * width);
      if (first !== last) {
        for (let k = first + 1; k < last; k++) {
          const chain = chains[k];
          if (chain[chain.length - 1] > top) {
            let lo = 0, hi = chain.length;
            while (lo < hi) {
              const mid = (lo + hi) >> 1;
              if (chain[mid] > top) hi = mid;
              else lo = mid + 1;
            }
            stops += chain.length - lo;
            top = chain[chain.length - 1];
          }
        }
        scan(last * width, high + 1);
      }
      out.push(stops);
    }
  }
  return out;
}

const n = data[0], q = data[1];
const value = data.slice(2, 2 + n);
const events = [];
for (let i = 0, at = 2 + n; i < q; i++, at += 3) events.push([data[at], data[at + 1], data[at + 2]]);
console.log(countStops(value, events).join("\n"));
