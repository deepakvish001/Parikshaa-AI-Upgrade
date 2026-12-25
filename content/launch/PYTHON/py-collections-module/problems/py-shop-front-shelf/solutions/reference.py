import sys
from collections import OrderedDict


class Shelf:
    def __init__(self, k):
        self.k = k
        self.order = OrderedDict()

    def sold(self, item):
        if item in self.order:
            self.order.move_to_end(item)
        else:
            self.order[item] = True
            if len(self.order) > self.k:
                self.order.popitem(last=False)

    def complaint(self, item):
        if item in self.order:
            self.order.move_to_end(item, last=False)

    def items(self):
        return list(self.order)


def main():
    lines = sys.stdin.read().split("\n")
    k, q = map(int, lines[0].split())
    shelf = Shelf(k)
    for line in lines[1:q + 1]:
        part = line.split()
        if part[0] == "S":
            shelf.sold(part[1])
        elif part[0] == "C":
            shelf.complaint(part[1])
        else:
            now = shelf.items()
            print(" ".join(now) if now else "-")


main()
