const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function better(a, b) {
  if (a.gold !== b.gold) return a.gold > b.gold;
  if (a.silver !== b.silver) return a.silver > b.silver;
  return a.bronze > b.bronze;
}

function winningHouse(houses) {
  let best = 0;
  for (let i = 1; i < houses.length; i++) {
    if (better(houses[i], houses[best])) best = i;
  }
  return houses[best].name;
}

const houses = [];
for (let i = 0; i < Number(data[0]); i++) {
  const [name, gold, silver, bronze] = data.slice(1 + 4 * i, 5 + 4 * i);
  houses.push({ name, gold: Number(gold), silver: Number(silver), bronze: Number(bronze) });
}
console.log(winningHouse(houses));
