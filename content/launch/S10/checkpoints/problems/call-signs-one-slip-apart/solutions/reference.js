const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function closeCalls(signs) {
  const count = new Map();
  for (const s of signs) count.set(s, (count.get(s) || 0) + 1);
  let total = 0;
  const groups = new Map();
  for (const [s, c] of count) {
    for (let i = 0; i < s.length; i++) {
      const key = s.slice(0, i) + "*" + s.slice(i + 1);
      const size = groups.get(key) || 0;
      total += size * c;
      groups.set(key, size + c);
    }
  }
  for (const [s, c] of count) {
    let found = 0;
    for (let i = 0; i < s.length; i++) {
      if (i + 1 < s.length && s[i] < s[i + 1])
        found += count.get(s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2)) || 0;
      if (i === 0 || s[i] !== s[i - 1]) found += count.get(s.slice(0, i) + s.slice(i + 1)) || 0;
    }
    total += c * found;
  }
  return total;
}

console.log(String(closeCalls(data.slice(1))));
