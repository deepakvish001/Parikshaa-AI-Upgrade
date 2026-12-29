class Offer:
    def price_after(self, total):
        raise NotImplementedError


class NoOffer(Offer):
    def price_after(self, total):
        return 0  # TODO


class FlatOff(Offer):
    def __init__(self, amount):
        pass

    def price_after(self, total):
        return 0


class PercentOff(Offer):
    def __init__(self, percent):
        pass

    def price_after(self, total):
        return 0


class Counter:
    def __init__(self, offer):
        pass

    def set_offer(self, offer):
        pass

    def bill(self, total):
        return 0

    def earned(self):
        return 0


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
