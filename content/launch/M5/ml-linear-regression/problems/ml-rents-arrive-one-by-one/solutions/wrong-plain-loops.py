import sys
import numpy as np


class RentBook:
    def __init__(self, d):
        self.d = d
        self.flats = []

    def add(self, x, rent):
        self.flats.append((*x.tolist(), rent))

    def remove(self, x, rent):
        self.flats.remove((*x.tolist(), rent))

    def predict(self, x):
        if len(self.flats) < self.d + 1:
            return None
        rows = np.array(self.flats, dtype=float)
        A = np.column_stack([np.ones(len(rows)), rows[:, :-1]])
        w = np.linalg.lstsq(A, rows[:, -1], rcond=None)[0]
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
