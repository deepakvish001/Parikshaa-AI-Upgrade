const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the letters in the order of the language, or "-1".
function scriptOrder(words) {
  const seen = new Set();
  for (const word of words) for (const ch of word) seen.add(ch);
  const letters = [...seen].sort();
  const after = new Map(letters.map((c) => [c, new Set()]));
  const waiting = new Map(letters.map((c) => [c, 0]));
  for (let i = 1; i < words.length; i++) {
    const a = words[i - 1];
    const b = words[i];
    let j = 0;
    while (j < a.length && j < b.length && a[j] === b[j]) j++;
    if (j < a.length && j < b.length) {
      if (!after.get(a[j]).has(b[j])) {
        after.get(a[j]).add(b[j]);
        waiting.set(b[j], waiting.get(b[j]) + 1);
      }
    } else if (a.length > b.length) {
      return "-1";
    }
  }
  const done = new Set();
  let order = "";
  for (;;) {
    const c = letters.find((x) => !done.has(x) && waiting.get(x) === 0);
    if (c === undefined) break;
    done.add(c);
    order += c;
    for (const d of after.get(c)) waiting.set(d, waiting.get(d) - 1);
  }
  return order.length === letters.length ? order : "-1";
}

console.log(scriptOrder(data.slice(1)));
