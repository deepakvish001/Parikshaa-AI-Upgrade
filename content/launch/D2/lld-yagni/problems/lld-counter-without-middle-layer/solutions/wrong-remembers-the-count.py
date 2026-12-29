class Stock:
    def count(self, item):
        raise NotImplementedError

    def change(self, item, by):
        raise NotImplementedError


class Counter:
    MOST_IN_ONE_SALE = 10

    def __init__(self, stock):
        self._stock = stock
        self._seen = {}

    def left(self, item):
        if item not in self._seen:
            self._seen[item] = max(0, self._stock.count(item))
        return self._seen[item]

    def sell(self, item, n):
        if n > self.MOST_IN_ONE_SALE:
            return "limit"
        there = self._stock.count(item)
        if there < 0:
            return "unknown"
        if there < n:
            return "short"
        self._stock.change(item, -n)
        self._seen.pop(item, None)
        return "sold"

    def restock(self, item, n):
        if self._stock.count(item) < 0:
            return "unknown"
        self._stock.change(item, n)
        self._seen.pop(item, None)
        return "ok"

    def use_stock(self, stock):
        self._stock = stock
        self._seen = {}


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
