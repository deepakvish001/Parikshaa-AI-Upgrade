import sys


class Item:
    def __init__(self, name, price):
        self.name = name
        self.price = price


def cheapest_index(cart):
    # Keep the index of the cheapest record. Strict < keeps the first one on a tie.
    best = 0
    for i in range(1, len(cart)):
        cur = cart[i].price
        best_price = cart[best].price
        if cur < best_price:  # viz: check
            best = i  # viz: move
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cart = []
    for k in range(n):
        cart.append(Item(data[1 + 2 * k], int(data[2 + 2 * k])))
    b = cheapest_index(cart)
    low = cart[b]
    sys.stdout.write(low.name + " " + str(low.price) + "\n")  # viz: print


main()
