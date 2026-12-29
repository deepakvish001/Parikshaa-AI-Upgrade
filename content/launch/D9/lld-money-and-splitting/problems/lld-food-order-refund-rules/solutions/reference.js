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
  #perKm;
  #freeFrom;
  constructor(perKm, freeFrom) {
    super();
    this.#perKm = perKm;
    this.#freeFrom = freeFrom;
  }
  fee(food, km) {
    return food >= this.#freeFrom ? 0 : km * this.#perKm;
  }
}

class StageRefund extends RefundRule {
  #percent;
  constructor(percent) {
    super();
    this.#percent = percent;
  }
  refund(stage, food, fee) {
    if (stage === "placed") return food + fee;
    return stage === "cooking" ? fee + Math.floor((food * this.#percent) / 100) : 0;
  }
}

class Restaurant {
  #menu = new Map();
  constructor(name, km) {
    this.name = name;
    this.km = km;
  }
  setDish(dish, price) {
    this.#menu.set(dish, price);
  }
  removeDish(dish) {
    return this.#menu.delete(dish);
  }
  has(dish) {
    return this.#menu.has(dish);
  }
  price(dish) {
    return this.#menu.get(dish) ?? 0;
  }
}

class Cart {
  #quantities = new Map();
  constructor(restaurant) {
    this.restaurant = restaurant;
  }
  add(dish, quantity) {
    this.#quantities.set(dish, (this.#quantities.get(dish) ?? 0) + quantity);
  }
  total() {
    let sum = 0;
    for (const [dish, n] of this.#quantities) sum += this.restaurant.price(dish) * n;
    return sum;
  }
  canBePlaced() {
    return [...this.#quantities.keys()].every((dish) => this.restaurant.has(dish));
  }
}

class Order {
  #food;
  #fee;
  #rule;
  stage = "placed";
  rider = null;
  refunded = 0;
  constructor(food, fee, rule) {
    this.#food = food;
    this.#fee = fee;
    this.#rule = rule;
  }
  bill() {
    return this.#food + this.#fee;
  }
  move(before, after) {
    if (this.stage !== before) return false;
    this.stage = after;
    return true;
  }
  cancel() {
    if (!["placed", "cooking", "onway"].includes(this.stage)) return -1;
    this.refunded = Math.min(this.bill(), this.#rule.refund(this.stage, this.#food, this.#fee));
    this.stage = "cancelled";
    return this.refunded;
  }
}

class FoodApp {
  #fee;
  #rule;
  #restaurants = new Map();
  #carts = new Map();
  #orders = new Map();
  #riders = new Set();
  #free = [];
  constructor(fee, rule) {
    this.#fee = fee;
    this.#rule = rule;
  }
  addRestaurant(restaurant) {
    if (this.#restaurants.has(restaurant.name)) return false;
    this.#restaurants.set(restaurant.name, restaurant);
    return true;
  }
  addRider(name) {
    if (this.#riders.has(name)) return false;
    this.#riders.add(name);
    this.#free.push(name);
    return true;
  }
  setFee(fee) {
    this.#fee = fee;
  }
  setRule(rule) {
    this.#rule = rule;
  }
  addToCart(customer, restaurant, dish, quantity) {
    const from = this.#restaurants.get(restaurant);
    if (!from?.has(dish)) return "no_dish";
    const cart = this.#carts.get(customer) ?? new Cart(from);
    if (cart.restaurant !== from) return "other_restaurant";
    this.#carts.set(customer, cart);
    cart.add(dish, quantity);
    return "ok";
  }
  cartTotal(customer) {
    return this.#carts.get(customer)?.total() ?? 0;
  }
  clearCart(customer) {
    this.#carts.delete(customer);
  }
  place(customer) {
    const cart = this.#carts.get(customer);
    if (!cart?.canBePlaced()) return 0;
    const food = cart.total();
    const id = this.#orders.size + 1;
    this.#orders.set(id, new Order(food, this.#fee.fee(food, cart.restaurant.km), this.#rule));
    this.clearCart(customer);
    return id;
  }
  cook(id) {
    return this.#orders.get(id)?.move("placed", "cooking") ?? false;
  }
  pickUp(id) {
    const order = this.#orders.get(id);
    if (!order || this.#free.length === 0 || !order.move("cooking", "onway")) return "-";
    order.rider = this.#free.shift();
    return order.rider;
  }
  deliver(id) {
    const order = this.#orders.get(id);
    if (!order?.move("onway", "delivered")) return false;
    this.#release(order);
    return true;
  }
  cancel(id) {
    const order = this.#orders.get(id);
    if (!order) return -1;
    const back = order.cancel();
    this.#release(order);
    return back;
  }
  status(id) {
    return this.#orders.get(id)?.stage ?? "unknown";
  }
  bill(id) {
    return this.#orders.get(id)?.bill() ?? 0;
  }
  earned() {
    let sum = 0;
    for (const order of this.#orders.values()) sum += order.bill() - order.refunded;
    return sum;
  }
  #release(order) {
    if (order.rider !== null) this.#free.push(order.rider);
    order.rider = null;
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
