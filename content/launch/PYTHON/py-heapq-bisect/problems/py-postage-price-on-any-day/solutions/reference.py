import bisect
import sys


class PriceBook:
    def __init__(self):
        self.days = []
        self.prices = []

    def set(self, day, price):
        i = bisect.bisect_left(self.days, day)
        if i < len(self.days) and self.days[i] == day:
            self.prices[i] = price
        else:
            self.days.insert(i, day)
            self.prices.insert(i, price)

    def drop(self, day):
        i = bisect.bisect_left(self.days, day)
        if i == len(self.days) or self.days[i] != day:
            return False
        del self.days[i]
        del self.prices[i]
        return True

    def price_on(self, day):
        i = bisect.bisect_right(self.days, day)
        return self.prices[i - 1] if i else -1

    def changes(self, first, last):
        return bisect.bisect_right(self.days, last) - bisect.bisect_left(self.days, first)

    def copy(self):
        other = PriceBook()
        other.days = self.days[:]
        other.prices = self.prices[:]
        return other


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
