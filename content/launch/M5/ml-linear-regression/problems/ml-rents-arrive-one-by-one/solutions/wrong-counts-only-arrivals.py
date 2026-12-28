import sys
import numpy as np


class RentBook:
    def __init__(self, d):
        self.S = np.zeros((d + 1, d + 1))
        self.v = np.zeros(d + 1)

    def change(self, x, rent, sign):
        a = np.concatenate(([1.0], x))
        self.S += sign * np.outer(a, a)
        self.came = getattr(self, "came", 0) + (sign > 0)
        self.v += sign * rent * a

    def add(self, x, rent):
        self.change(x, rent, 1)

    def remove(self, x, rent):
        self.change(x, rent, -1)

    def predict(self, x):
        if getattr(self, "came", 0) < len(self.v):
            return None
        w = np.linalg.lstsq(self.S, self.v, rcond=None)[0]
        return w[0] + w[1:] @ x


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        m, d = map(int, read().split())
        book = RentBook(d)
        for _ in range(m):
            sign, *rest = read().split()
            rest = np.array(rest, dtype=np.int64)
            if sign == "+":
                book.add(rest[:d], int(rest[d]))
            elif sign == "-":
                book.remove(rest[:d], int(rest[d]))
            else:
                rent = book.predict(rest)
                print("wait" if rent is None else "%.9f" % rent)


main()
