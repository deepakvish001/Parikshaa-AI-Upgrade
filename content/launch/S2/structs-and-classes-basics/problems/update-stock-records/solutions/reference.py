import sys


class Item:
    def __init__(self, code, qty):
        self.code = code
        self.qty = qty


def apply_update(stock, code, delta):
    # Find the item with this code and change its qty in place.
    # A change that would make qty negative is ignored.
    for i in range(len(stock)):
        if stock[i].code == code:
            new_qty = stock[i].qty + delta
            if new_qty >= 0:
                stock[i].qty = new_qty  # viz: apply
            else:
                kept = stock[i].qty  # viz: skip
            return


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
        line = it.code + " " + str(it.qty)
        out.append(line)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
