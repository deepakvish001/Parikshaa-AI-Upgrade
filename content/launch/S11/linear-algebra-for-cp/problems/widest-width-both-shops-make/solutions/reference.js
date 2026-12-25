const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a and b are lists of BigInt. Return a BigInt.
function widestCommon(a, b) {
  const basis = new Array(60).fill(null);
  const shared = new Array(60).fill(0n);
  const top = (v) => {
    const high = Number(v >> 32n);
    return high ? 63 - Math.clz32(high) : 31 - Math.clz32(Number(v));
  };
  for (const [values, first] of [[a, true], [b, false]]) {
    for (let v of values) {
      let part = first ? v : 0n;
      while (v) {
        const t = top(v);
        if (basis[t] === null) {
          basis[t] = [v, part];
          break;
        }
        v ^= basis[t][0];
        part ^= basis[t][1];
      }
      if (v) continue;
      while (part) {
        const t = top(part);
        if (!shared[t]) {
          shared[t] = part;
          break;
        }
        part ^= shared[t];
      }
    }
  }
  let best = 0n;
  for (let t = 59; t >= 0; t--) if ((best ^ shared[t]) > best) best ^= shared[t];
  return best;
}

let at = 1;
const out = [];
for (let c = 0; c < Number(data[0]); c++) {
  const x = Number(data[at]);
  const y = Number(data[at + 1]);
  at += 2;
  const a = data.slice(at, at + x).map((s) => BigInt(s));
  at += x;
  const b = data.slice(at, at + y).map((s) => BigInt(s));
  at += y;
  out.push(String(widestCommon(a, b)));
}
console.log(out.join("\n"));
