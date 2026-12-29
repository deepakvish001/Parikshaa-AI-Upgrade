class BasketView:
    def count(self, item):
        raise NotImplementedError

    def price(self, item):
        raise NotImplementedError

    def total(self):
        raise NotImplementedError


class Offer:
    def name(self):
        raise NotImplementedError

    def saving(self, basket):
        raise NotImplementedError


class Basket(BasketView):
    def put(self, item, price, count):
        pass  # TODO

    def take(self, item, count):
        return False

    def count(self, item):
        return 0

    def price(self, item):
        return 0

    def total(self):
        return 0


class FreeUnits(Offer):
    def __init__(self, name, item, buy, free):
        pass

    def name(self):
        return ""

    def saving(self, basket):
        return 0


class ItemPercent(Offer):
    def __init__(self, name, item, percent):
        pass

    def name(self):
        return ""

    def saving(self, basket):
        return 0


class PairPrice(Offer):
    def __init__(self, name, first, second, price):
        pass

    def name(self):
        return ""

    def saving(self, basket):
        return 0


class OfferDesk:
    def add_offer(self, group, offer):
        pass

    def end_offer(self, name):
        return False

    def bill(self, basket):
        return []


# ---- The program around your classes. ----
class BigBasket(Offer):
    def __init__(self, name, least, amount):
        self.title, self.least, self.amount = name, least, amount

    def name(self):
        return self.title

    def saving(self, basket):
        return self.amount if basket.total() >= self.least else 0


def main():
    desk, baskets = OfferDesk(), {"main": Basket()}
    basket = baskets["main"]
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "basket":
            basket = baskets.setdefault(a[0], Basket())
        elif name == "put":
            basket.put(a[0], int(a[1]), int(a[2]))
        elif name == "take":
            print("yes" if basket.take(a[0], int(a[1])) else "no")
        elif name == "free":
            desk.add_offer(a[0], FreeUnits(a[1], a[2], int(a[3]), int(a[4])))
        elif name == "percent":
            desk.add_offer(a[0], ItemPercent(a[1], a[2], int(a[3])))
        elif name == "pair":
            desk.add_offer(a[0], PairPrice(a[1], a[2], a[3], int(a[4])))
        elif name == "big":
            desk.add_offer(a[0], BigBasket(a[1], int(a[2]), int(a[3])))
        elif name == "end":
            print("yes" if desk.end_offer(a[0]) else "no")
        else:
            print(" ".join(desk.bill(basket)))


main()
