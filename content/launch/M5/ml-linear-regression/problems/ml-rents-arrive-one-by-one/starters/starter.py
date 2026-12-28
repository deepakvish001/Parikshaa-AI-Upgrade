import sys
import numpy as np


class RentBook:
    def __init__(self, d):
        pass
    def add(self, x, rent):
        pass
    def remove(self, x, rent):
        pass
    def predict(self, x):
        return None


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
