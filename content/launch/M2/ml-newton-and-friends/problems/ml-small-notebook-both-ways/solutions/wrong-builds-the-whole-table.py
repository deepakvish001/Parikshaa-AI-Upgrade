import sys
import numpy as np


class Notebook:
    def __init__(self, d, m):
        self.m, self.H, self.pages = m, None, []
        self.d = d
    def add(self, s, y):
        if s @ y > 0.1 * np.sqrt(s @ s) * np.sqrt(y @ y):
            self.pages = (self.pages + [(s, y)])[-self.m:]
    def table(self):
        if not self.pages:
            return np.eye(self.d)
        s, y = self.pages[-1]
        H = np.eye(self.d) * (s @ y) / (y @ y)
        for s, y in self.pages:
            V = np.eye(self.d) - np.outer(s, y) / (s @ y)
            H = V @ H @ V.T + np.outer(s, s) / (s @ y)
        return H
    def which_way(self, g):
        return -self.table() @ g
    def what_bend(self, v):
        return np.linalg.solve(self.table(), v)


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
