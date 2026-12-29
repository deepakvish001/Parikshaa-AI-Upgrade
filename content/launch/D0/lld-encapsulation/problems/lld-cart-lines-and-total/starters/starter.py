class Line:
    def __init__(self, name, price, quantity):
        self.name, self.price, self.quantity = name, price, quantity


class Cart:
    def __init__(self):
        pass  # TODO

    def add(self, name, price, quantity):
        return False

    def change(self, name, quantity):
        return False

    def remove(self, name):
        return False

    def total(self):
        return 0

    def lines(self):
        return []


# ---- The program around your classes. ----
def main():
    cart, mine = Cart(), []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "add":
            print("yes" if cart.add(a[0], int(a[1]), int(a[2])) else "no")
        elif name == "change":
            print("yes" if cart.change(a[0], int(a[1])) else "no")
        elif name == "remove":
            print("yes" if cart.remove(a[0]) else "no")
        elif name == "total":
            print(cart.total())
        elif name == "edit":
            if int(a[0]) <= len(mine):
                mine[int(a[0]) - 1].quantity = int(a[1])
        elif name == "empty":
            mine.clear()
        else:
            if name == "lines":
                mine = cart.lines()
            print(" ".join(f"{x.name}:{x.price}:{x.quantity}" for x in mine) or "-")


main()
