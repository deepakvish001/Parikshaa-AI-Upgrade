class Deal:
    def name(self):
        raise NotImplementedError

    def needs(self):
        raise NotImplementedError

    def cost(self, separate):
        raise NotImplementedError


class Combo(Deal):
    def __init__(self, name, needs, price):
        self._name = name
        self._needs = dict(needs)
        self._price = price

    def name(self):
        return self._name

    def needs(self):
        return dict(self._needs)

    def cost(self, separate):
        return self._price


class Canteen:
    def __init__(self):
        self._prices = {}
        self._deals = []
        self._orders = {}  # order -> {item: plates}
        self._closed = {}  # order -> its lines, fixed

    def set_price(self, item, price):
        self._prices[item] = price

    def add_deal(self, deal):
        self._deals.append(deal)

    def add(self, order, item, count):
        if order in self._closed or item not in self._prices:
            return False
        plates = self._orders.setdefault(order, {})
        plates[item] = plates.get(item, 0) + count
        return True

    def remove(self, order, item, count):
        plates = self._orders.get(order, {})
        if order in self._closed or plates.get(item, 0) < count:
            return False
        plates[item] -= count
        if plates[item] == 0:
            del plates[item]
        return True

    def total(self, order):
        return sum(amount for _, _, amount in self._lines(order))

    def receipt(self, order):
        return [f"{name}:{count}:{amount}" for name, count, amount in self._lines(order)]

    def close(self, order):
        if order in self._closed or order not in self._orders:
            return False
        self._closed[order] = self._lines(order)
        return True

    def _lines(self, order):
        if order in self._closed:
            return self._closed[order]
        left = dict(self._orders.get(order, {}))
        lines = []
        for deal in self._deals:
            if not isinstance(deal, Combo):
                continue
            needs = deal.needs()
            times = min(left.get(item, 0) // n for item, n in needs.items())
            if times == 0:
                continue
            separate = sum(self._prices[item] * n for item, n in needs.items())
            cost = deal.cost(separate)
            if cost >= separate:
                continue
            for item, n in needs.items():
                left[item] -= times * n
            lines.append((deal.name(), times, times * cost))
        for item, count in left.items():
            if count > 0:
                lines.append((item, count, count * self._prices[item]))
        return lines


# ---- The program around your classes. ----
class PercentDeal(Deal):
    def __init__(self, name, needs, percent):
        self.title, self.plates, self.percent = name, dict(needs), percent

    def name(self):
        return self.title

    def needs(self):
        return dict(self.plates)

    def cost(self, separate):
        return separate - separate * self.percent // 100


def main():
    canteen = Canteen()
    needs = {}  # one map, used again for every deal
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "price":
            canteen.set_price(a[0], int(a[1]))
        elif name in ("combo", "percent"):
            needs.clear()
            for i in range(int(a[2])):
                needs[a[3 + 2 * i]] = int(a[4 + 2 * i])
            canteen.add_deal((Combo if name == "combo" else PercentDeal)(a[0], needs, int(a[1])))
        elif name == "add":
            print("yes" if canteen.add(a[0], a[1], int(a[2])) else "no")
        elif name == "remove":
            print("yes" if canteen.remove(a[0], a[1], int(a[2])) else "no")
        elif name == "close":
            print("yes" if canteen.close(a[0]) else "no")
        elif name == "total":
            print(canteen.total(a[0]))
        else:
            print(" ".join(canteen.receipt(a[0])) or "-")


main()
