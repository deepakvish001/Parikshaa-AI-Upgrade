const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const coins = Number(data[0]);    // the child's coins are already read
const price = Number(data[1]);    // the coins for one game are already read

const games = Math.floor(coins / price);
const rest = coins - games * price;
console.log(`Games: ${games}`);
console.log(`Coins left: ${rest}`);
