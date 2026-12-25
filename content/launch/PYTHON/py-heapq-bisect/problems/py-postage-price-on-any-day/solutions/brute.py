import sys


class PriceBook:
    def __init__(self):
        self.table = {}

    def set(self, day, price):
        self.table[day] = price

    def drop(self, day):
        if day in self.table:
            del self.table[day]
            return True
        return False

    def price_on(self, day):
        best = None
        for d in self.table:
            if d <= day and (best is None or d > best):
                best = d
        return -1 if best is None else self.table[best]

    def changes(self, first, last):
        total = 0
        for d in self.table:
            if first <= d <= last:
                total += 1
        return total

    def copy(self):
        other = PriceBook()
        other.table = dict(self.table)
        return other


lines = sys.stdin.read().split("\n")
books = [PriceBook() for _ in range(3)]
for line in lines[1:1 + int(lines[0])]:
    p = line.split()
    op = p[0]
    v = [int(x) for x in p[1:]]
    if op == "set":
        books[v[0]].set(v[1], v[2])
    elif op == "drop":
        print("yes" if books[v[0]].drop(v[1]) else "no")
    elif op == "ask":
        print(books[v[0]].price_on(v[1]))
    elif op == "changes":
        print(books[v[0]].changes(v[1], v[2]))
    else:
        books[v[1]] = books[v[0]].copy()
