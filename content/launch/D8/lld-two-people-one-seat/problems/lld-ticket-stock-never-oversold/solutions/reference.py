class TicketStock:
    def __init__(self, prices):
        self._prices = prices
        self._left = {}
        self._money = 0

    def add(self, show, count):
        self._left[show] = self.left(show) + count

    def sell(self, show, count):
        left = self.left(show)
        if left < count:
            return -1
        money = self._prices.price_of(show, left) * count
        self._left[show] = left - count
        self._money += money
        return money

    def left(self, show):
        return self._left.get(show, 0)

    def taken(self):
        return self._money


class RisingPrice:
    def price_of(self, show, left):
        return max(10, 500 - left)


def main():
    stock = TicketStock(RisingPrice())
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "add":
            stock.add(a[0], int(a[1]))
        elif name == "sell":
            print(stock.sell(a[0], int(a[1])))
        elif name == "left":
            print(stock.left(a[0]))
        elif name == "taken":
            print(stock.taken())
        else:
            got = [stock.sell(a[0], int(a[3])) for _ in range(int(a[1]) * int(a[2]))]
            good = [x for x in got if x >= 0]
            print("sold", len(good), "refused", len(got) - len(good), "money", sum(good))


main()
