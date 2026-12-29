class Line:
    def __init__(self, name, price, quantity):
        self.name, self.price, self.quantity = name, price, quantity


class Cart:
    MOST = 20

    def __init__(self):
        self._lines = {}
        self._sum = 0

    def add(self, name, price, quantity):
        line = self._lines.get(name)
        pieces = quantity + (line.quantity if line else 0)
        if pieces > self.MOST:
            return False
        self._sum += price * quantity
        if line:
            line.price, line.quantity = price, pieces
        else:
            self._lines[name] = Line(name, price, pieces)
        return True

    def change(self, name, quantity):
        if name not in self._lines or quantity > self.MOST:
            return False
        if quantity == 0:
            return self.remove(name)
        line = self._lines[name]
        self._sum += line.price * (quantity - line.quantity)
        line.quantity = quantity
        return True

    def remove(self, name):
        line = self._lines.pop(name, None)
        if line:
            self._sum -= line.price * line.quantity
        return line is not None

    def total(self):
        return self._sum

    def lines(self):
        return [Line(line.name, line.price, line.quantity) for line in self._lines.values()]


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
