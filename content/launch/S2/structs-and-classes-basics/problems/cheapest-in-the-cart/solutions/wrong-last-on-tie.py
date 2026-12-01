import sys


class Item:
    def __init__(self, name, price):
        self.name = name
        self.price = price


# Wrong: <= moves best on a tie too, so the LAST of the items sharing the lowest price wins.
def cheapest_index(cart):
    best = 0
    for i in range(1, len(cart)):
        if cart[i].price <= cart[best].price:
            best = i
    return best


data = sys.stdin.read().split()
n = int(data[0])
cart = [Item(data[1 + 2 * k], int(data[2 + 2 * k])) for k in range(n)]
b = cheapest_index(cart)
print(cart[b].name, cart[b].price)
