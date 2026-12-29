from collections import deque


class DeliveryFee:
    def fee(self, food, km):
        raise NotImplementedError


class RefundRule:
    def refund(self, stage, food, fee):
        raise NotImplementedError


class DistanceFee(DeliveryFee):
    def __init__(self, per_km, free_from):
        pass  # TODO
    def fee(self, food, km):
        return 0
class StageRefund(RefundRule):
    def __init__(self, percent):
        pass
    def refund(self, stage, food, fee):
        return 0
class Restaurant:
    def __init__(self, name, km):
        pass
    def set_dish(self, dish, price):
        pass
    def remove_dish(self, dish):
        return False
class FoodApp:
    def __init__(self, fee, rule):
        pass
    def add_restaurant(self, restaurant):
        return False
    def add_rider(self, name):
        return False
    def set_fee(self, fee):
        pass
    def set_rule(self, rule):
        pass
    def add_to_cart(self, customer, restaurant, dish, quantity):
        return ""
    def cart_total(self, customer):
        return 0
    def clear_cart(self, customer):
        pass
    def place(self, customer):
        return 0
    def cook(self, order_id):
        return False
    def pick_up(self, order_id):
        return ""
    def deliver(self, order_id):
        return False
    def cancel(self, order_id):
        return 0
    def status(self, order_id):
        return ""
    def bill(self, order_id):
        return 0
    def earned(self):
        return 0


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
