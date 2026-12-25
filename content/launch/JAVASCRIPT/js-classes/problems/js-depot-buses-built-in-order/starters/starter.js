// Write Vehicle, Bus and SleeperBus here.
class Vehicle {
  constructor(name, log) {}
}
class Bus extends Vehicle {}
class SleeperBus extends Bus {}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const out = [];
const log = (text) => {
  out.push(text);
};
const cars = [];
for (let i = 1; i <= q; i++) {
  const w = lines[i].split(" ");
  if (w[0] === "new") {
    try {
      if (w[1] === "V") cars.push(new Vehicle(w[2], log));
      else if (w[1] === "B") cars.push(new Bus(w[2], Number(w[3]), log));
      else cars.push(new SleeperBus(w[2], Number(w[3]), Number(w[4]), log));
    } catch (e) {
      log(`failed: ${e.message}`);
    }
    continue;
  }
  const car = cars[w[1] - 1];
  if (w[0] === "start") car.start();
  else if (w[0] === "tag") log(`#${car.serial} ${car.label()}`);
  else if (w[0] === "rename") car.name = w[2];
  else if (car instanceof Bus) car.grow(Number(w[2]));
  else log("no seats to grow");
}
console.log(out.join("\n"));
