import sys


class Item:
    def __init__(self, code, qty):
        self.code = code
        self.qty = qty


# Wrong: adds every delta without the "not below 0" check, so a quantity can become negative.
def apply_update(stock, code, delta):
    for it in stock:
        if it.code == code:
            it.qty += delta
            return


data = sys.stdin.read().split()
n = int(data[0])
stock = [Item(data[1 + 2 * k], int(data[2 + 2 * k])) for k in range(n)]
pos = 1 + 2 * n
m = int(data[pos])
for k in range(m):
    apply_update(stock, data[pos + 1 + 2 * k], int(data[pos + 2 + 2 * k]))
for it in stock:
    print(it.code, it.qty)
