class Stock:
    def count(self, item):
        raise NotImplementedError

    def change(self, item, by):
        raise NotImplementedError


class StockGateway:
    def __init__(self, stock):
        self._stock = stock

    def count(self, item):
        return self._stock.count(item)

    def change(self, item, by):
        self._stock.change(item, by)


class StockService:
    MOST_IN_ONE_SALE = 10

    def __init__(self, stock):
        self._gateway = StockGateway(stock)

    def allows(self, n):
        return n <= self.MOST_IN_ONE_SALE

    def knows(self, item):
        return self._gateway.count(item) >= 0

    def left(self, item):
        return self._gateway.count(item) if self.knows(item) else 0

    def change(self, item, by):
        self._gateway.change(item, by)


class Counter:
    # TODO: talk to the stock directly, and make use_stock work
    def __init__(self, stock):
        self._stock = stock
        self._service = StockService(stock)

    def left(self, item):
        return self._service.left(item)

    def sell(self, item, n):
        if not self._service.allows(n):
            return "limit"
        if not self._service.knows(item):
            return "unknown"
        if self._service.left(item) < n:
            return "short"
        self._service.change(item, -n)
        return "sold"

    def restock(self, item, n):
        if not self._service.knows(item):
            return "unknown"
        self._service.change(item, n)
        return "ok"

    def use_stock(self, stock):
        self._stock = stock


# ---- The program around your classes. ----
class Shelf(Stock):
    def __init__(self):
        self.items, self.counts, self.changes = {}, 0, 0

    def count(self, item):
        self.counts += 1
        return self.items.get(item, -1)

    def change(self, item, by):
        self.changes += 1
        self.items[item] += by


def main():
    shelves = {"a": Shelf(), "b": Shelf()}
    counters = {"1": Counter(shelves["a"]), "2": Counter(shelves["a"])}
    for _ in range(int(input())):
        name, who, *a = input().split()
        if name == "put":
            shelves[who].items[a[0]] = int(a[1])
        elif name == "left":
            print(counters[who].left(a[0]))
        elif name == "sell":
            print(counters[who].sell(a[0], int(a[1])))
        elif name == "restock":
            print(counters[who].restock(a[0], int(a[1])))
        elif name == "use":
            counters[who].use_stock(shelves[a[0]])
        else:
            print(shelves[who].counts, shelves[who].changes)


main()
