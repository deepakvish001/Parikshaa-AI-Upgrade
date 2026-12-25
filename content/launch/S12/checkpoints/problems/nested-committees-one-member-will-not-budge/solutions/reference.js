const data = require("fs").readFileSync(0, "utf8").trim();

// Return [result, fewest changes, then one answer for every member in order].
function lockedChanges(motion) {
  const value = [], needK = [], kids = [], stack = [];
  let number = 0;
  for (let i = 0; i < motion.length; i++) {
    const ch = motion[i];
    if (ch >= "0" && ch <= "9") {
      number = number * 10 + Number(ch);
      const after = motion[i + 1];
      if (after === "(" || (after >= "0" && after <= "9")) continue;
      if (stack.length) kids[stack[stack.length - 1]].push(value.length);
      value.push(number);
      needK.push(0);
      kids.push([]);
      number = 0;
    } else if (ch === "(") {
      if (stack.length) kids[stack[stack.length - 1]].push(value.length);
      stack.push(value.length);
      value.push(0);
      needK.push(number);
      kids.push([]);
      number = 0;
    } else if (ch === ")") {
      stack.pop();
    }
  }
  const total = value.length;
  const huge = 1000000000;
  const cost = new Array(total).fill(1);
  const take = new Array(total).fill(0);
  const spare = new Array(total).fill(huge);
  for (let v = total - 1; v >= 0; v--) {
    if (!kids[v].length) continue;
    let yes = 0;
    for (const c of kids[v]) yes += value[c];
    value[v] = yes >= needK[v] ? 1 : 0;
    take[v] = value[v] ? yes - needK[v] + 1 : needK[v] - yes;
    const same = kids[v].filter((c) => value[c] === value[v]);
    const other = kids[v].filter((c) => value[c] !== value[v]);
    same.sort((a, b) => cost[a] - cost[b]);
    let sum = 0;
    for (let r = 0; r < take[v]; r++) sum += cost[same[r]];
    cost[v] = sum;
    if (same.length > take[v]) spare[v] = cost[same[take[v]]];
    kids[v] = same.concat(other);
  }
  const limit = new Array(total).fill(huge);
  const plus = new Array(total).fill(0);
  const out = [value[0], cost[0]];
  for (let v = 0; v < total; v++) {
    if (!kids[v].length) {
      const best = limit[v] + plus[v];
      out.push(best < huge / 2 ? best : -1);
      continue;
    }
    kids[v].forEach((c, r) => {
      if (r < take[v]) {
        const more = cost[v] - cost[c];
        limit[c] = Math.min(spare[v], limit[v] - more);
        plus[c] = plus[v] + more;
      } else {
        limit[c] = 0;
        plus[c] = cost[0];
      }
    });
  }
  return out;
}

const out = lockedChanges(data);
console.log(out[0] + " " + out[1]);
console.log(out.slice(2).join(" "));
