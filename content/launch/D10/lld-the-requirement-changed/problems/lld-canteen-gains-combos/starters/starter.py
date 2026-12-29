class Deal:
    def name(self):
        raise NotImplementedError

    def needs(self):
        raise NotImplementedError

    def cost(self, separate):
        raise NotImplementedError


class Combo(Deal):
    def __init__(self, name, needs, price):
        pass  # TODO: a deal with a fixed price

    def name(self):
        return ""

    def needs(self):
        return {}

    def cost(self, separate):
        return 0


class Canteen:
    def __init__(self):
        self.prices = {}
        self.orders = {}  # order -> {item: plates}
        self.closed_totals = {}
        self.closed_receipts = {}

    def set_price(self, item, price):
        self.prices[item] = price

    def add_deal(self, deal):
        pass  # new: not known to the canteen yet

    def add(self, order, item, count):
        if order in self.closed_totals or item not in self.prices:
            return False
        if order not in self.orders:
            self.orders[order] = {}
        plates = self.orders[order]
        plates[item] = plates.get(item, 0) + count
        return True

    def remove(self, order, item, count):
        if order in self.closed_totals or order not in self.orders:
            return False
        plates = self.orders[order]
        if plates.get(item, 0) < count:
            return False
        plates[item] -= count
        if plates[item] == 0:
            del plates[item]
        return True

    def total(self, order):
        if order in self.closed_totals:
            return self.closed_totals[order]
        if order not in self.orders:
            return 0
        amount = 0
        for item, count in self.orders[order].items():
            amount += self.prices[item] * count
        return amount

    def receipt(self, order):
        if order in self.closed_receipts:
            return list(self.closed_receipts[order])
        if order not in self.orders:
            return []
        lines = []
        for item, count in self.orders[order].items():
            lines.append(f"{item}:{count}:{self.prices[item] * count}")
        return lines

    def close(self, order):
        if order in self.closed_totals or order not in self.orders:
            return False
        amount = self.total(order)
        lines = self.receipt(order)
        self.closed_totals[order] = amount
        self.closed_receipts[order] = lines
        return True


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
