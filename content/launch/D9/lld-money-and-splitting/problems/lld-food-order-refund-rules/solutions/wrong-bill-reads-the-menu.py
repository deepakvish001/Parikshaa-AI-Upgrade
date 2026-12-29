from collections import deque


class DeliveryFee:
    def fee(self, food, km):
        raise NotImplementedError


class RefundRule:
    def refund(self, stage, food, fee):
        raise NotImplementedError


class DistanceFee(DeliveryFee):
    def __init__(self, per_km, free_from):
        self.per_km, self.free_from = per_km, free_from

    def fee(self, food, km):
        return 0 if food >= self.free_from else km * self.per_km


class StageRefund(RefundRule):
    def __init__(self, percent):
        self.percent = percent

    def refund(self, stage, food, fee):
        if stage == "placed":
            return food + fee
        return fee + food * self.percent // 100 if stage == "cooking" else 0


class Restaurant:
    def __init__(self, name, km):
        self.name, self.km = name, km
        self._menu = {}

    def set_dish(self, dish, price):
        self._menu[dish] = price

    def remove_dish(self, dish):
        return self._menu.pop(dish, None) is not None

    def has(self, dish):
        return dish in self._menu

    def price(self, dish):
        return self._menu.get(dish, 0)


class Cart:
    def __init__(self, restaurant):
        self.restaurant = restaurant
        self._quantities = {}

    def add(self, dish, quantity):
        self._quantities[dish] = self._quantities.get(dish, 0) + quantity

    def total(self):
        return sum(self.restaurant.price(d) * n for d, n in self._quantities.items())

    def can_be_placed(self):
        return all(self.restaurant.has(d) for d in self._quantities)


class Order:
    def __init__(self, food, fee, rule):
        self._cart, self._fee, self._rule = food, fee, rule
        self.stage = "placed"
        self.rider = None
        self.refunded = 0

    @property
    def _food(self):
        return self._cart.total()

    def bill(self):
        return self._food + self._fee

    def move(self, before, after):
        if self.stage != before:
            return False
        self.stage = after
        return True

    def cancel(self):
        if self.stage not in ("placed", "cooking", "onway"):
            return -1
        self.refunded = min(self.bill(), self._rule.refund(self.stage, self._food, self._fee))
        self.stage = "cancelled"
        return self.refunded


class FoodApp:
    def __init__(self, fee, rule):
        self._fee, self._rule = fee, rule
        self._restaurants = {}
        self._carts = {}
        self._orders = []
        self._riders = set()
        self._free = deque()

    def add_restaurant(self, restaurant):
        return self._restaurants.setdefault(restaurant.name, restaurant) is restaurant

    def add_rider(self, name):
        if name in self._riders:
            return False
        self._riders.add(name)
        self._free.append(name)
        return True

    def set_fee(self, fee):
        self._fee = fee

    def set_rule(self, rule):
        self._rule = rule

    def add_to_cart(self, customer, restaurant, dish, quantity):
        place = self._restaurants.get(restaurant)
        if place is None or not place.has(dish):
            return "no_dish"
        cart = self._carts.setdefault(customer, Cart(place))
        if cart.restaurant is not place:
            return "other_restaurant"
        cart.add(dish, quantity)
        return "ok"

    def cart_total(self, customer):
        return self._carts[customer].total() if customer in self._carts else 0

    def clear_cart(self, customer):
        self._carts.pop(customer, None)

    def place(self, customer):
        cart = self._carts.get(customer)
        if cart is None or not cart.can_be_placed():
            return 0
        food = cart.total()
        self._orders.append(Order(cart, self._fee.fee(food, cart.restaurant.km), self._rule))
        self.clear_cart(customer)
        return len(self._orders)

    def cook(self, order_id):
        order = self._order(order_id)
        return order is not None and order.move("placed", "cooking")

    def pick_up(self, order_id):
        order = self._order(order_id)
        if order is None or not self._free or not order.move("cooking", "onway"):
            return "-"
        order.rider = self._free.popleft()
        return order.rider

    def deliver(self, order_id):
        order = self._order(order_id)
        if order is None or not order.move("onway", "delivered"):
            return False
        self._release(order)
        return True

    def cancel(self, order_id):
        order = self._order(order_id)
        if order is None:
            return -1
        back = order.cancel()
        self._release(order)
        return back

    def status(self, order_id):
        order = self._order(order_id)
        return "unknown" if order is None else order.stage

    def bill(self, order_id):
        order = self._order(order_id)
        return 0 if order is None else order.bill()

    def earned(self):
        return sum(o.bill() - o.refunded for o in self._orders)

    def _order(self, order_id):
        return self._orders[order_id - 1] if 1 <= order_id <= len(self._orders) else None

    def _release(self, order):
        if order.rider is not None:
            self._free.append(order.rider)
            order.rider = None


# ---- The program around your classes. ----
class FlatFee(DeliveryFee):
    def __init__(self, rupees):
        self.rupees = rupees

    def fee(self, food, km):
        return self.rupees


class KindRefund(RefundRule):
    def __init__(self, extra):
        self.extra = extra

    def refund(self, stage, food, fee):
        return food + fee + self.extra


def main():
    q, per_km, free_from, percent = map(int, input().split())
    app = FoodApp(DistanceFee(per_km, free_from), StageRefund(percent))
    places = {}
    by_id = {"cook": app.cook, "pickup": app.pick_up, "deliver": app.deliver,
             "cancel": app.cancel, "status": app.status, "bill": app.bill}
    for _ in range(q):
        name, *a = input().split()
        answer = None
        if name == "restaurant":
            place = Restaurant(a[0], int(a[1]))
            places.setdefault(a[0], place)
            answer = app.add_restaurant(place)
        elif name == "rider":
            answer = app.add_rider(a[0])
        elif name == "dish":
            places[a[0]].set_dish(a[1], int(a[2]))
        elif name == "undish":
            answer = places[a[0]].remove_dish(a[1])
        elif name == "add":
            answer = app.add_to_cart(a[0], a[1], a[2], int(a[3]))
        elif name == "total":
            answer = app.cart_total(a[0])
        elif name == "clear":
            app.clear_cart(a[0])
        elif name == "place":
            answer = app.place(a[0])
        elif name == "flatfee":
            app.set_fee(FlatFee(int(a[0])))
        elif name == "rule":
            app.set_rule(StageRefund(int(a[0])))
        elif name == "kind":
            app.set_rule(KindRefund(int(a[0])))
        elif name == "earned":
            answer = app.earned()
        else:
            answer = by_id[name](int(a[0]))
        if isinstance(answer, bool):
            answer = "ok" if answer else "no"
        if answer is not None:
            print(answer)


main()
