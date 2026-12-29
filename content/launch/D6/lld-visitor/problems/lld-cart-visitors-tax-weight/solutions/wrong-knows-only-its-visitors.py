class Visitor:
    def visit_book(self, book):
        raise NotImplementedError

    def visit_fruit(self, fruit):
        raise NotImplementedError

    def visit_lamp(self, lamp):
        raise NotImplementedError


class Item:
    def accept(self, visitor):
        raise NotImplementedError


class Book(Item):
    def __init__(self, name, price, pages):
        self.name, self.price, self.pages = name, price, pages

    def accept(self, visitor):
        visitor.visit_book(self)


class Fruit(Item):
    def __init__(self, name, per_kilo, grams):
        self.name, self.per_kilo, self.grams = name, per_kilo, grams

    def accept(self, visitor):
        visitor.visit_fruit(self)


class Lamp(Item):
    def __init__(self, name, price, grams, watts):
        self.name, self.price, self.grams, self.watts = name, price, grams, watts

    def accept(self, visitor):
        visitor.visit_lamp(self)


class Cart:
    def __init__(self):
        self._items = []

    def add(self, item):
        self._items.append(item)

    def visit(self, visitor):
        if isinstance(visitor, (TaxVisitor, WeightVisitor, LabelVisitor)):
            for item in self._items:
                item.accept(visitor)


class TaxVisitor(Visitor):
    def __init__(self):
        self._total = 0

    def visit_book(self, book):
        pass

    def visit_fruit(self, fruit):
        self._total += fruit.per_kilo * fruit.grams // 1000 * 5 // 100

    def visit_lamp(self, lamp):
        self._total += lamp.price * 18 // 100

    def total(self):
        return self._total


class WeightVisitor(Visitor):
    def __init__(self):
        self._total = 0

    def visit_book(self, book):
        self._total += 100 + 3 * book.pages

    def visit_fruit(self, fruit):
        self._total += fruit.grams

    def visit_lamp(self, lamp):
        self._total += lamp.grams

    def total(self):
        return self._total


class LabelVisitor(Visitor):
    def __init__(self):
        self._labels = []

    def visit_book(self, book):
        self._labels.append(f"book:{book.name}")

    def visit_fruit(self, fruit):
        self._labels.append(f"fruit:{fruit.name}:{fruit.grams}g")

    def visit_lamp(self, lamp):
        self._labels.append(f"lamp:{lamp.name}:{lamp.watts}w")

    def labels(self):
        return list(self._labels)


# ---- The program around your classes. ----
class CostVisitor(Visitor):
    def __init__(self):
        self.sum = 0

    def visit_book(self, book):
        self.sum += book.price

    def visit_fruit(self, fruit):
        self.sum += fruit.per_kilo * fruit.grams // 1000

    def visit_lamp(self, lamp):
        self.sum += lamp.price

    def total(self):
        return self.sum


def main():
    cart = Cart()
    carts = {"main": cart}
    goods = {"book": Book, "fruit": Fruit, "lamp": Lamp}
    totals = {"tax": TaxVisitor, "weight": WeightVisitor, "cost": CostVisitor}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "cart":
            cart = carts.setdefault(a[0], Cart())
        elif name in goods:
            cart.add(goods[name](a[0], *[int(x) for x in a[1:]]))
        elif name in totals:
            visitor = totals[name]()
            cart.visit(visitor)
            print(visitor.total())
        elif name == "truck":
            visitor = WeightVisitor()
            for one in carts.values():
                one.visit(visitor)
            print(visitor.total())
        else:
            visitor = LabelVisitor()
            cart.visit(visitor)
            visitor.labels().append("scribble")  # the caller's own list
            print(" ".join(visitor.labels()) or "-")


main()
