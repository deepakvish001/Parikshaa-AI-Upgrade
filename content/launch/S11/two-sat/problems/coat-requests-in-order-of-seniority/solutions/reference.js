const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rules: array of [u, v], at least one must come true. Return the string of 1 and 0, or "NO".
function grantRequests(n, rules, requests) {
  const lit = (w) => 2 * (Math.abs(w) - 1) + (w < 0 ? 1 : 0);
  const forced = Array.from({ length: 2 * n }, () => []);
  for (const [u, v] of rules) {
    forced[lit(u) ^ 1].push(lit(v));
    forced[lit(v) ^ 1].push(lit(u));
  }
  const colour = new Int32Array(n).fill(-1);
  const fix = (start) => {
    if (colour[start >> 1] >= 0) return colour[start >> 1] === (start & 1);
    colour[start >> 1] = start & 1;
    const trail = [start];
    for (let i = 0; i < trail.length; i++) {
      for (const b of forced[trail[i]]) {
        if (colour[b >> 1] < 0) {
          colour[b >> 1] = b & 1;
          trail.push(b);
        } else if (colour[b >> 1] !== (b & 1)) {
          for (const x of trail) colour[x >> 1] = -1;
          return false;
        }
      }
    }
    return true;
  };
  const out = [];
  for (const w of requests) {
    const granted = fix(lit(w));
    out.push(granted ? "1" : "0");
    if (!granted && !fix(lit(w) ^ 1)) return "NO";
  }
  for (let i = 0; i < n; i++) if (colour[i] < 0 && !fix(2 * i) && !fix(2 * i + 1)) return "NO";
  return out.join("");
}

const [n, m, q] = data;
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(grantRequests(n, rules, data.slice(3 + 2 * m, 3 + 2 * m + q)));
