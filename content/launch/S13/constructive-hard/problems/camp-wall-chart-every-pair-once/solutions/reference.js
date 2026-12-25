const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lines is a list of [u, v]. Return m lists: the players on seats 1..m+1.
function campSheets(m, lines) {
  const adj = Array.from({ length: m + 2 }, () => []);
  for (const [u, v] of lines) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const side = new Array(m + 2).fill(-1);
  side[1] = 0;
  const todo = [1];
  for (const v of todo) {
    for (const u of adj[v]) {
      if (side[u] < 0) {
        side[u] = 1 - side[v];
        todo.push(u);
      }
    }
  }
  const leaf = (v) => adj[v].length === 1;
  let start = 1;
  for (let v = 1; v <= m + 1; v++) {
    if (!leaf(v) && adj[v].filter((u) => !leaf(u)).length < 2) start = v;
  }
  const order = [start];
  if (m === 1) order.push(2);
  let v = m === 1 ? 0 : start, before = 0;
  while (v) {
    order.push(...adj[v].filter(leaf));
    const then = adj[v].find((u) => !leaf(u) && u !== before) || 0;
    if (then) order.push(then);
    before = v;
    v = then;
  }
  const used = [0, 0];
  const label = new Array(m + 2).fill(0);
  for (const seat of order) label[seat] = used[side[seat]]++;
  const sheets = [];
  for (let day = 0; day < m; day++) {
    const sheet = [];
    for (let s = 1; s <= m + 1; s++) sheet.push(((label[s] + (side[s] ? m - day : day)) % m) + 1);
    sheets.push(sheet);
  }
  return sheets;
}

const m = data[0];
const lines = [];
for (let i = 0; i < m; i++) lines.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(campSheets(m, lines).map((sheet) => sheet.join(" ")).join("\n"));
