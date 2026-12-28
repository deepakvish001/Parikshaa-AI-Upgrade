import sys
import numpy as np


class Notebook:
    def __init__(self, d, m):
        self.m = m
        self.pages = []
        self.size = 1.0
        self.helpers = None

    def add(self, s, y):
        sy = float(s @ y)
        if not sy > 0.1 * np.sqrt(s @ s) * np.sqrt(y @ y):
            if len(self.pages) == self.m and self.m > 1:
                self.pages.pop(0)
                self.helpers = None
            return
        self.pages.append((s.copy(), y.copy(), sy))
        if len(self.pages) > self.m:
            self.pages.pop(0)
        s, y, sy = self.pages[-1]
        self.size = sy / float(y @ y)
        self.helpers = None

    def which_way(self, g):
        v = g.copy()
        taken = []
        for s, y, sy in reversed(self.pages):
            a = (s @ v) / sy
            v -= a * y
            taken.append(a)
        v *= self.size
        for s, y, sy in self.pages:
            v += (taken.pop() - (y @ v) / sy) * s
        return -v

    def inverse_times(self, v, upto):
        out = v / self.size
        for (s, y, sy), (a, sa) in zip(self.pages[:upto], self.helpers):
            out += y * ((y @ v) / sy) - a * ((a @ v) / sa)
        return out

    def what_bend(self, v):
        if self.helpers is None:
            self.helpers = []
            for i, (s, y, sy) in enumerate(self.pages):
                a = self.inverse_times(s, i)
                self.helpers.append((a, float(s @ a)))
        return self.inverse_times(v, len(self.pages))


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
