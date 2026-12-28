import sys
from fractions import Fraction


class RentBook:
    def __init__(self, d):
        self.d = d
        self.flats = []

    def add(self, x, rent):
        self.flats.append((list(x), rent))

    def remove(self, x, rent):
        self.flats.remove((list(x), rent))

    def predict(self, x):
        m = self.d + 1
        if len(self.flats) < m:
            return None
        full = [[1] + f + [rent] for f, rent in self.flats]
        table = [[Fraction(sum(r[i] * r[j] for r in full)) for j in range(m + 1)] for i in range(m)]
        for i in range(m):
            p = next(r for r in range(i, m) if table[r][i] != 0)
            table[i], table[p] = table[p], table[i]
            table[i] = [v / table[i][i] for v in table[i]]
            for r in range(m):
                if r != i:
                    k = table[r][i]
                    table[r] = [a - k * b for a, b in zip(table[r], table[i])]
        return table[0][m] + sum(table[j + 1][m] * v for j, v in enumerate(x))


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        m, d = map(int, read().split())
        book = RentBook(d)
        for _ in range(m):
            sign, *rest = read().split()
            rest = [int(v) for v in rest]
            if sign == "+":
                book.add(rest[:d], rest[d])
            elif sign == "-":
                book.remove(rest[:d], rest[d])
            else:
                rent = book.predict(rest)
                print("wait" if rent is None else "%.9f" % rent)


main()
