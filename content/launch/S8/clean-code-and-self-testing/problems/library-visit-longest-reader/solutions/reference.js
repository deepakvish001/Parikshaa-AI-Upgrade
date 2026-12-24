const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// kinds[i] is "I" or "O". Return [id, total minutes], or [0, 0].
function longestReader(kinds, times, ids, close) {
  const inside = new Map();
  const total = new Map();
  for (let i = 0; i < kinds.length; i++) {
    const member = ids[i];
    if (kinds[i] === "I") {
      if (!inside.has(member)) inside.set(member, times[i]);
      continue;
    }
    if (!inside.has(member)) continue;
    total.set(member, (total.get(member) || 0) + times[i] - inside.get(member));
    inside.delete(member);
  }
  for (const [member, start] of inside) total.set(member, (total.get(member) || 0) + close - start);
  let best = [0, 0];
  for (const [member, minutes] of total) {
    if (minutes > best[1] || (minutes === best[1] && minutes > 0 && member < best[0])) best = [member, minutes];
  }
  return best;
}

const n = Number(data[0]);
const kinds = [], times = [], ids = [];
for (let i = 0; i < n; i++) {
  kinds.push(data[2 + 3 * i]);
  times.push(Number(data[3 + 3 * i]));
  ids.push(Number(data[4 + 3 * i]));
}
console.log(longestReader(kinds, times, ids, Number(data[1])).join(" "));
