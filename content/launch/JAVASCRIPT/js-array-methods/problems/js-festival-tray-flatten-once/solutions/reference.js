const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
function sortTray(tray) {
  return tray.flatMap((item) => {
    if (Array.isArray(item)) {
      const good = item.filter((code) => !code.startsWith("X"));
      return good.length ? [good] : [];
    }
    if (item.startsWith("X")) return [];
    if (item.startsWith("R")) return [item, "ACK-" + item];
    return [item];
  });
}
let p = 0;
const n = Number(data[p++]);
const list = [];
for (let i = 0; i < n; i++) {
  if (data[p++] === "S") {
    list.push(data[p++]);
  } else {
    const k = Number(data[p++]);
    list.push(data.slice(p, p + k));
    p += k;
  }
}
const result = sortTray({ flatMap: (fn) => list.flatMap((x, i) => fn(x, i)) });
const out = [String(result.length)];
for (const item of result) out.push(Array.isArray(item) ? ["bundle", ...item].join(" ") : String(item));
out.push("old " + list.reduce((sum, x) => sum + (Array.isArray(x) ? x.length : 0), 0));
console.log(out.join("\n"));
