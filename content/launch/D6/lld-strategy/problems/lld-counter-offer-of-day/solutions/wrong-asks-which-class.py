class Offer:
    def price_after(self, total):
        raise NotImplementedError


class NoOffer(Offer):
    def price_after(self, total):
        return total


class FlatOff(Offer):
    def __init__(self, amount):
        self.amount = amount

    def price_after(self, total):
        return max(0, total - self.amount)


class PercentOff(Offer):
    def __init__(self, percent):
        self.percent = percent

    def price_after(self, total):
        return total - total * self.percent // 100


class Counter:
    def __init__(self, offer):
        self._offer = offer
        self._earned = 0

    def set_offer(self, offer):
        self._offer = offer

    def bill(self, total):
        known = isinstance(self._offer, (FlatOff, PercentOff))
        price = self._offer.price_after(total) if known else total
        self._earned += price
        return price

    def earned(self):
        return self._earned


# ---- The program around your classes. ----
class HalfAbove(Offer):
    def __init__(self, limit):
        self.limit = limit

    def price_after(self, total):
        return total - max(0, total - self.limit) // 2


def main():
    counters = [Counter(NoOffer()), Counter(NoOffer())]
    kinds = {"flat": FlatOff, "percent": PercentOff, "half": HalfAbove}
    for _ in range(int(input())):
        name, *rest = input().split()
        a = [int(x) for x in rest]
        counter = counters[a[0] - 1]
        if name == "none":
            counter.set_offer(NoOffer())
        elif name == "bill":
            print(counter.bill(a[1]))
        elif name == "earned":
            print(counter.earned())
        else:
            counter.set_offer(kinds[name](a[1]))


main()
