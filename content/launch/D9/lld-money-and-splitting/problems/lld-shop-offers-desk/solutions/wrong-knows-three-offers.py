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
    def __init__(self):
        self._units = {}
        self._prices = {}

    def put(self, item, price, count):
        self._units[item] = self.count(item) + count
        self._prices[item] = price

    def take(self, item, count):
        if self.count(item) < count:
            return False
        self._units[item] -= count
        return True

    def count(self, item):
        return self._units.get(item, 0)

    def price(self, item):
        return self._prices[item] if self.count(item) else 0

    def total(self):
        return sum(units * self._prices[item] for item, units in self._units.items())


class NamedOffer(Offer):
    def __init__(self, name):
        self._name = name

    def name(self):
        return self._name


class FreeUnits(NamedOffer):
    def __init__(self, name, item, buy, free):
        super().__init__(name)
        self._item, self._buy, self._free = item, buy, free

    def saving(self, basket):
        sets = basket.count(self._item) // (self._buy + self._free)
        return sets * self._free * basket.price(self._item)


class ItemPercent(NamedOffer):
    def __init__(self, name, item, percent):
        super().__init__(name)
        self._item, self._percent = item, percent

    def saving(self, basket):
        return basket.count(self._item) * basket.price(self._item) * self._percent // 100


class PairPrice(NamedOffer):
    def __init__(self, name, first, second, price):
        super().__init__(name)
        self._first, self._second, self._price = first, second, price

    def saving(self, basket):
        pairs = min(basket.count(self._first), basket.count(self._second))
        apart = basket.price(self._first) + basket.price(self._second)
        return pairs * max(0, apart - self._price)


class OfferDesk:
    def __init__(self):
        self._groups = {}

    def add_offer(self, group, offer):
        self._groups.setdefault(group, []).append(offer)

    def end_offer(self, name):
        for offers in self._groups.values():
            for offer in offers:
                if offer.name() == name:
                    offers.remove(offer)
                    return True
        return False

    def bill(self, basket):
        left = basket.total()
        words = [f"total:{left}"]
        for group in sorted(self._groups):
            name, best = "", 0
            for offer in self._groups[group]:
                known = isinstance(offer, (FreeUnits, ItemPercent, PairPrice))
                saving = offer.saving(basket) if known else 0
                if saving > best:
                    name, best = offer.name(), saving
            best = min(best, left)
            if best > 0:
                words.append(f"{name}:{best}")
                left -= best
        words.append(f"pay:{left}")
        return words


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
