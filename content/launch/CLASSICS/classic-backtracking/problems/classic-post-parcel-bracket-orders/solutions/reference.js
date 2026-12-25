const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return all balanced strings of n pairs with depth at most d, in dictionary order.
function bracketOrders(n, d) {
  const records = [];
  const go = (opened, closed, path) => {
    if (closed === n) {
      records.push(path);
      return;
    }
    if (opened < n && opened - closed < d) go(opened + 1, closed, path + "(");
    if (closed < opened) go(opened, closed + 1, path + ")");
  };
  go(0, 0, "");
  return records;
}

console.log(bracketOrders(data[0], data[1]).join("\n"));
