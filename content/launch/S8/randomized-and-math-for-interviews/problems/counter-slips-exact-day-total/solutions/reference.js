const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Each amount is text like "48.75". Return the total in the same form.
function dayTotal(amounts) {
  const column = [];
  for (const amount of amounts) {
    let place = 0;
    for (let i = amount.length - 1; i >= 0; i--) {
      if (amount[i] === ".") continue;
      if (place === column.length) column.push(0);
      column[place++] += amount.charCodeAt(i) - 48;
    }
  }
  const out = [];
  let carry = 0;
  for (let place = 0; place < column.length || carry > 0; place++) {
    const value = carry + (place < column.length ? column[place] : 0);
    out.push(value % 10);
    carry = Math.floor(value / 10);
  }
  while (out.length > 3 && out[out.length - 1] === 0) out.pop();
  const text = out.reverse().join("");
  return text.slice(0, -2) + "." + text.slice(-2);
}

console.log(dayTotal(data.slice(1)));
