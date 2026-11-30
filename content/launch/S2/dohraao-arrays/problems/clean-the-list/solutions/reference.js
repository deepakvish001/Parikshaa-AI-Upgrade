const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Copy every reading we keep to box w, the next free box at the front. Returns how many were kept.
function cleanList(a, n) {
  let w = 0;
  for (let i = 0; i < n; i++) {
    if (a[i] < 0) continue;
    a[w] = a[i];
    w++;
  }
  return w;
}

function main() {
  const n = Number(data[0]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
  const w = cleanList(a, n);
  process.stdout.write(String(w) + "\n" + a.slice(0, w).join(" ") + "\n");
}

main();
