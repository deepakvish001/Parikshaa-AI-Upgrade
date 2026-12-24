const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the badge number after each event.
function badgeTotals(k, kind, app) {
  const unread = new Int32Array(k + 1);
  const muted = new Uint8Array(k + 1);
  const shown = [];
  let total = 0;
  for (let i = 0; i < kind.length; i++) {
    const a = app[i];
    if (!muted[a]) total -= unread[a];
    if (kind[i] === "P") unread[a]++;
    else if (kind[i] === "R") unread[a] = 0;
    else muted[a] ^= 1;
    if (!muted[a]) total += unread[a];
    shown.push(total);
  }
  return shown;
}

const k = Number(data[0]), q = Number(data[1]);
const kind = [], app = [];
for (let i = 0; i < q; i++) {
  kind.push(data[2 + 2 * i]);
  app.push(Number(data[3 + 2 * i]));
}
console.log(badgeTotals(k, kind, app).join("\n"));
