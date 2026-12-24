const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// ops: [kind, word] pairs. Return the suggestions of the F events.
function contactSearch(ops) {
  const calls = new Map(), best = new Map(), out = [];
  for (const [kind, word] of ops) {
    if (kind === "C") {
      const c = (calls.get(word) || 0) + 1;
      calls.set(word, c);
      for (let i = 1; i <= word.length; i++) {
        const prefix = word.slice(0, i);
        const old = best.get(prefix);
        if (old === undefined || c > calls.get(old) || (c === calls.get(old) && word < old)) best.set(prefix, word);
      }
    } else {
      out.push(best.has(word) ? best.get(word) : "-");
    }
  }
  return out;
}

const ops = [];
for (let i = 0; i < Number(data[0]); i++) ops.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(contactSearch(ops).join(" "));
