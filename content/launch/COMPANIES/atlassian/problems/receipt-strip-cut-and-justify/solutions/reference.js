const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function justify(w, pieces) {
  const gaps = pieces.length - 1;
  if (gaps === 0) return pieces[0].padEnd(w, ".");
  const letters = pieces.reduce((s, p) => s + p.length, 0);
  const base = Math.floor((w - letters) / gaps), extra = (w - letters) % gaps;
  let text = pieces[0];
  for (let i = 0; i < gaps; i++) text += ".".repeat(base + (i < extra ? 1 : 0)) + pieces[i + 1];
  return text;
}
// Return the lines, each exactly w characters.
function printStrip(w, words) {
  const lines = [];
  let pieces = [], used = 0;
  for (const word of words) {
    let start = 0;
    while (true) {
      const rest = word.length - start;
      const need = pieces.length ? used + 1 + rest : rest;
      if (need <= w) {
        pieces.push(word.substring(start));
        used = need;
        break;
      }
      const room = pieces.length ? w - used - 1 : w;
      if (room >= 3) {
        pieces.push(word.substring(start, start + room - 1) + "-");
        start += room - 1;
        used = w;
      }
      lines.push(justify(w, pieces));
      pieces = [];
      used = 0;
    }
  }
  lines.push(pieces.join(".").padEnd(w, "."));
  return lines;
}

console.log(printStrip(Number(data[1]), data.slice(2)).join("\n"));
