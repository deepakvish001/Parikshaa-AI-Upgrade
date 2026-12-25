import sys


class OutOfStock(Exception):
    def __init__(self, item, wanted, left):
        super().__init__(f"{item}: wanted {wanted}, left {left}")
        OutOfStock.item = item
        OutOfStock.wanted = wanted
        OutOfStock.left = left


def sell(stock, item, qty):
    left = stock.get(item, 0)
    if qty > left:
        raise OutOfStock(item, qty, left)
    stock[item] = left - qty
    return stock[item]


def main():
    words = sys.stdin.read().split()
    n, q = int(words[0]), int(words[1])
    stock = {words[2 + 2 * i]: int(words[3 + 2 * i]) for i in range(n)}
    errors = []
    for j in range(q):
        item = words[2 + 2 * n + 2 * j]
        qty = int(words[3 + 2 * n + 2 * j])
        try:
            print("ok", sell(stock, item, qty))
        except OutOfStock as error:
            errors.append(error)
            print(error)
    for error in errors:
        print(error.item, error.wanted - error.left)
    print("errors", len(errors))


main()
