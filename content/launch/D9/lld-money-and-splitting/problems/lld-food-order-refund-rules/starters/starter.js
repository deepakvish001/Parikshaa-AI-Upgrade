class DeliveryFee {
  fee(food, km) {
    throw new Error("write fee in your class");
  }
}

class RefundRule {
  refund(stage, food, fee) {
    throw new Error("write refund in your class");
  }
}

class DistanceFee extends DeliveryFee {
  constructor(perKm, freeFrom) {
    super(); // TODO
  }

  fee(food, km) {
    return 0;
  }
}

class StageRefund extends RefundRule {
  constructor(percent) {
    super();
  }

  refund(stage, food, fee) {
    return 0;
  }
}

class Restaurant {
  constructor(name, km) {}
  setDish(dish, price) {}
  removeDish(dish) {
    return false;
  }
}

class FoodApp {
  constructor(fee, rule) {}
  addRestaurant(restaurant) {
    return false;
  }

  addRider(name) {
    return false;
  }

  setFee(fee) {}
  setRule(rule) {}
  addToCart(customer, restaurant, dish, quantity) {
    return "";
  }

  cartTotal(customer) {
    return 0;
  }

  clearCart(customer) {}
  place(customer) {
    return 0;
  }

  cook(id) {
    return false;
  }

  pickUp(id) {
    return "";
  }

  deliver(id) {
    return false;
  }

  cancel(id) {
    return 0;
  }

  status(id) {
    return "";
  }

  bill(id) {
    return 0;
  }

  earned() {
    return 0;
  }
}

// ---- The program around your classes. ----
class FlatFee extends DeliveryFee {
  constructor(rupees) {
    super();
    this.rupees = rupees;
  }

  fee(food, km) {
    return this.rupees;
  }
}

class KindRefund extends RefundRule {
  constructor(extra) {
    super();
    this.extra = extra;
  }

  refund(stage, food, fee) {
    return food + fee + this.extra;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const [, perKm, freeFrom, percent] = rows[0].split(" ").map(Number);
const app = new FoodApp(new DistanceFee(perKm, freeFrom), new StageRefund(percent));
const places = new Map();
const run = {
  restaurant: (name, km) => {
    const place = new Restaurant(name, Number(km));
    if (!places.has(name)) places.set(name, place);
    return app.addRestaurant(place);
  },
  rider: (name) => app.addRider(name),
  dish: (place, dish, price) => void places.get(place).setDish(dish, Number(price)),
  undish: (place, dish) => places.get(place).removeDish(dish),
  add: (customer, place, dish, n) => app.addToCart(customer, place, dish, Number(n)),
  total: (customer) => app.cartTotal(customer),
  clear: (customer) => void app.clearCart(customer),
  place: (customer) => app.place(customer),
  flatfee: (x) => void app.setFee(new FlatFee(Number(x))),
  rule: (x) => void app.setRule(new StageRefund(Number(x))),
  kind: (x) => void app.setRule(new KindRefund(Number(x))),
  earned: () => app.earned(),
  cook: (id) => app.cook(Number(id)),
  pickup: (id) => app.pickUp(Number(id)),
  deliver: (id) => app.deliver(Number(id)),
  cancel: (id) => app.cancel(Number(id)),
  status: (id) => app.status(Number(id)),
  bill: (id) => app.bill(Number(id)),
};

const out = [];
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  const answer = run[name](...a);
  if (answer !== undefined) out.push(answer === true ? "ok" : answer === false ? "no" : answer);
}

console.log(out.join("\n"));
