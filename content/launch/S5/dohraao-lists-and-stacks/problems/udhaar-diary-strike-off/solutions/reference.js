const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((w) => w.length > 0).map(Number);

// Returns [number of strike-offs, amounts left on the page]. Sums stay below 2^53: Numbers are exact.
function strikeOff(a) {
  const kept = [];
  const pre = [0];
  const where = new Map([[0, 0]]);
  let strikes = 0;
  for (const v of a) {
    const p = pre[pre.length - 1] + v;
    if (where.has(p)) {
      const t = where.get(p);
      while (pre.length - 1 > t) {
        where.delete(pre.pop());
        kept.pop();
      }
      strikes++;
    } else {
      kept.push(v);
      pre.push(p);
      where.set(p, pre.length - 1);
    }
  }
  return [strikes, kept];
}

const n = data[0];
const [strikes, kept] = strikeOff(data.slice(1, 1 + n));
let out = `${strikes} ${kept.length}\n`;
if (kept.length > 0) out += kept.join(" ") + "\n";
process.stdout.write(out);
