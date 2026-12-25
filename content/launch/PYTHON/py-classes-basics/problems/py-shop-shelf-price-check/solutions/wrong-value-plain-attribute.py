class Shelf:
    def __init__(self, price, stock):
        self.price = price
        self.stock = stock

    @property
    def price(self):
        return self._price

    @price.setter
    def price(self, x):
        if not 1 <= x <= 10000:
            raise ValueError("price")
        self._price = x

    @property
    def stock(self):
        return self._stock

    @stock.setter
    def stock(self, x):
        if not 0 <= x <= 500:
            raise ValueError("stock")
        self._stock = x

    @property
    def value(self):
        return self._price * self._stock

    @value.setter
    def value(self, x):
        pass


def main():
    k, q = map(int, input().split())
    shelves = {}
    for _ in range(q):
        parts = input().split()
        op, i = parts[0], int(parts[1])
        if op == "new":
            try:
                shelves[i] = Shelf(int(parts[2]), int(parts[3]))
                print("ok")
            except ValueError:
                print("bad")
            continue
        if i not in shelves:
            print("none")
            continue
        shelf = shelves[i]
        if op == "show":
            print(shelf.price, shelf.stock, shelf.value)
        elif op == "value":
            try:
                shelf.value = int(parts[2])
                print("changed")
            except AttributeError:
                print("read only")
        else:
            x = int(parts[2])
            try:
                if op == "price":
                    shelf.price = x
                elif op == "stock":
                    shelf.stock = x
                else:
                    shelf.stock -= x
                print("ok")
            except ValueError:
                print("bad")


main()
