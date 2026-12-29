class Ledger:
    def __init__(self):
        self._total = 0

    def add(self, amount):
        self._total += amount

    def total(self):
        return self._total


class Shop:
    def __init__(self, orders, refunds, ledger):
        self.orders, self.refunds, self.ledger = orders, refunds, ledger


# A catalog has price_of(item), a messenger has send(customer, text).
class OrderDesk:
    def __init__(self, catalog, ledger, messenger):
        self._catalog, self._ledger, self._messenger = catalog, ledger, messenger
        self._seen = {}

    def order(self, customer, item, count):
        if item not in self._seen:
            self._seen[item] = self._catalog.price_of(item)
        price = self._seen[item]
        if price == 0:
            return -1
        cost = price * count
        self._ledger.add(cost)
        self._messenger.send(customer, f"paid {cost}")
        return cost


class RefundDesk:
    def __init__(self, ledger, messenger):
        self._ledger, self._messenger = ledger, messenger

    def refund(self, customer, amount):
        if amount > self._ledger.total():
            return False
        self._ledger.add(-amount)
        self._messenger.send(customer, f"back {amount}")
        return True


def wire_shop(catalog, messenger):
    ledger = Ledger()
    return Shop(OrderDesk(catalog, ledger, messenger), RefundDesk(ledger, messenger), ledger)


# ---- The program around your classes. ----
class TableCatalog:
    def __init__(self):
        self.prices = {}

    def price_of(self, item):
        return self.prices.get(item, 0)


class PrintingMessenger:
    def __init__(self, shop):
        self.shop = shop

    def send(self, customer, text):
        print(self.shop, customer, text)


class OnePrice:
    def __init__(self, price):
        self.price = price

    def price_of(self, item):
        return self.price


class CountingMessenger:
    count = 0

    def send(self, customer, text):
        self.count += 1


def main():
    catalogs = {name: TableCatalog() for name in ("north", "south")}
    shops = {name: wire_shop(catalogs[name], PrintingMessenger(name)) for name in catalogs}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "price":
            catalogs[a[0]].prices[a[1]] = int(a[2])
        elif name == "order":
            print(shops[a[0]].orders.order(a[1], a[2], int(a[3])))
        elif name == "refund":
            print("yes" if shops[a[0]].refunds.refund(a[1], int(a[2])) else "no")
        elif name == "total":
            print(shops[a[0]].ledger.total())
        else:
            ledger, messenger = Ledger(), CountingMessenger()
            desk = OrderDesk(OnePrice(int(a[0])), ledger, messenger)
            print(desk.order("test", "thing", int(a[1])), ledger.total(), messenger.count)


main()
