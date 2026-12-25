const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the number of pieces of s that can be changed into t.
function countMatching(s, t) {
  const want = [0, 0, 0], now = [0, 0, 0];
  for (let i = 0; i < t.length; i++) want[t.charCodeAt(i) - 97] += i % 2 === 0 ? 1 : -1;
  const seen = new Map([[want[0] + "," + want[1] + "," + want[2], 1]]);
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    now[s.charCodeAt(i) - 97] += i % 2 === 0 ? 1 : -1;
    total += seen.get(now[0] + "," + now[1] + "," + now[2]) || 0;
    const side = i % 2 === 0 ? -1 : 1;
    const key = (now[0] + side * want[0]) + "," + (now[1] + side * want[1]) + "," + (now[2] + side * want[2]);
    seen.set(key, (seen.get(key) || 0) + 1);
  }
  return total;
}

console.log(String(countMatching(data[0], data[1])));
