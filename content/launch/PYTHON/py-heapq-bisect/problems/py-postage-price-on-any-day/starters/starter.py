import bisect
import sys


# Write the class PriceBook: set, drop, price_on, changes and copy.
class PriceBook:
    def __init__(self):
        pass
~     def set(self, day, price):
        pass
~     def drop(self, day):
        return False
~     def price_on(self, day):
        return -1
~     def changes(self, first, last):
        return 0
~     def copy(self):
        return PriceBook()


def main():
    lines = sys.stdin.read().split("\n")
    books = [PriceBook() for _ in range(3)]
    out = []
    for line in lines[1:1 + int(lines[0])]:
        p = line.split()
        op = p[0]
        v = [int(x) for x in p[1:]]
        if op == "set":
            books[v[0]].set(v[1], v[2])
        elif op == "drop":
            out.append("yes" if books[v[0]].drop(v[1]) else "no")
        elif op == "ask":
            out.append(str(books[v[0]].price_on(v[1])))
        elif op == "changes":
            out.append(str(books[v[0]].changes(v[1], v[2])))
        else:
            books[v[1]] = books[v[0]].copy()
    print("\n".join(out))


main()
