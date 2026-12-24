const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// key[i] is "S", "V" or "B"; price[i] matters only for "S". Return the total after each key.
function billTotals(key, price) {
  const bill = [], gone = [], shown = [];
  let total = 0;
  for (let i = 0; i < key.length; i++) {
    if (key[i] === "S") {
      bill.push(price[i]);
      gone.length = 0;
      total += price[i];
    } else if (key[i] === "V" && bill.length) {
      gone.push(bill.pop());
      total -= gone[gone.length - 1];
    } else if (key[i] === "B" && gone.length) {
      bill.push(gone.pop());
      total += bill[bill.length - 1];
    }
    shown.push(total);
  }
  return shown;
}

const key = [], price = [];
let at = 1;
for (let i = 0; i < Number(data[0]); i++) {
  key.push(data[at]);
  if (data[at] === "S") {
    price.push(Number(data[at + 1]));
    at += 2;
  } else {
    price.push(0);
    at += 1;
  }
}
console.log(billTotals(key, price).join("\n"));
