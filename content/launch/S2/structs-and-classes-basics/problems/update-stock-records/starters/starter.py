import sys


class Item:
    def __init__(self, code, qty):
        self.code = code
        self.qty = qty


def apply_update(stock, code, delta):
    # Find the item with this code and add delta to its qty, in place.
    # If the new qty would be below 0, ignore this update.
    # TODO: your code here
    pass


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    stock = []
    for k in range(n):
        stock.append(Item(data[1 + 2 * k], int(data[2 + 2 * k])))
    pos = 1 + 2 * n
    m = int(data[pos])
    for k in range(m):
        apply_update(stock, data[pos + 1 + 2 * k], int(data[pos + 2 + 2 * k]))
    out = []
    for it in stock:
        out.append(it.code + " " + str(it.qty))
    sys.stdout.write("\n".join(out) + "\n")


main()
