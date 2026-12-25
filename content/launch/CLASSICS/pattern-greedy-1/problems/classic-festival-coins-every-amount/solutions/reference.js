const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestCoins(coins, amount) {
  let reach = 0;
  let used = 0;
  let bought = 0;
  while (reach < amount) {
    if (used < coins.length && coins[used] <= reach + 1) {
      reach += coins[used];
      used++;
    } else {
      reach += reach + 1;
      bought++;
    }
  }
  return bought;
}

console.log(String(fewestCoins(data.slice(2), data[1])));
