class Line:
    def __init__(self, item, price, quantity):
        self.item, self.price, self.quantity = item, price, quantity


class Order:
    def __init__(self):
        self._lines = []

    def _find(self, item):
        return next((x for x in self._lines if x.item == item), None)

    def add_item(self, item, price, quantity):
        line = self._find(item)
        if line:
            line.quantity += quantity
        else:
            self._lines.append(Line(item, price, quantity))

    def set_quantity(self, item, quantity):
        line = self._find(item)
        if line is None:
            return False
        line.quantity = quantity
        if quantity == 0:
            self._lines.remove(line)
        return True

    def total(self):
        return sum(x.price * x.quantity for x in self._lines)

    def lines(self):
        return list(self._lines)

    def copy(self):
        other = Order()
        other._lines = [Line(x.item, x.price, x.quantity) for x in self._lines]
        return other


# ---- The program around your classes. ----
def main():
    orders = {}
    for _ in range(int(input())):
        name, o, *a = input().split()
        order = orders.setdefault(o, Order())
        if name == "add":
            order.add_item(a[0], int(a[1]), int(a[2]))
        elif name == "set":
            print("yes" if order.set_quantity(a[0], int(a[1])) else "no")
        elif name == "total":
            print(order.total())
        elif name == "show":
            print(" ".join(f"{x.item}:{x.price}:{x.quantity}" for x in order.lines()) or "-")
        elif name == "scribble":
            lines = order.lines()
            for x in lines:
                x.quantity = 0
            lines.clear()
        else:
            orders[a[0]] = order.copy()


main()
