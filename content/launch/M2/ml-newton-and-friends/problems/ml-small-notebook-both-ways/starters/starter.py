import sys
import numpy as np


class Notebook:
    def __init__(self, d, m):
        pass
    def add(self, s, y):
        pass
    def which_way(self, g):
        pass
    def what_bend(self, v):
        pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, m, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        book = Notebook(d, m)
        for _ in range(q):
            kind = data[at]
            size = 2 * d if kind == "P" else d
            v = np.array(data[at + 1:at + 1 + size], dtype=np.float64)
            at += 1 + size
            if kind == "P":
                book.add(v[:d], v[d:])
                continue
            w = book.which_way(v) if kind == "W" else book.what_bend(v)
            print(" ".join("%.9f" % u for u in [*w[:6], np.sqrt(w @ w)]))


main()
