import sys


class Item:
    def __init__(self, name, price):
        self.name = name
        self.price = price


def cheapest_index(cart):
    # Return the index of the item with the lowest price.
    # On a tie, return the index of the first such item.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cart = []
    for k in range(n):
        cart.append(Item(data[1 + 2 * k], int(data[2 + 2 * k])))
    b = cheapest_index(cart)
    sys.stdout.write(cart[b].name + " " + str(cart[b].price) + "\n")


main()
