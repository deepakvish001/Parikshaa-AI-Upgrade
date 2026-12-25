import sys
from collections import OrderedDict


# Write the class Shelf here.
class Shelf:
    def __init__(self, k):
        pass
    def sold(self, item):
        pass
    def complaint(self, item):
        pass
    def items(self):
        return []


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
