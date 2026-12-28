import sys
import numpy as np


class Spread:
    def __init__(self):
        self.n = 0
        self.mean = 0.0
        self.apart = 0.0

    def merge(self, m, mean, apart):
        if m == 0:
            return
        total = self.n + m
        gap = mean - self.mean
        self.apart += apart + gap * gap * (self.n / total) * m
        self.mean += gap * (m / total)
        self.n = total

    def add(self, values):
        mean = float(values.mean())
        self.merge(len(values), mean, float(((values - mean) ** 2).sum()))

    def absorb(self, other):
        middle = (self.mean + other.mean) / 2 if self.n and other.n else self.mean + other.mean
        self.merge(other.n, other.mean, other.apart)
        self.mean = middle

    def report(self):
        if self.n == 0:
            return 0, 0.0, 0.0
        return self.n, self.mean, self.apart / self.n


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        k, q = int(data[at]), int(data[at + 1])
        at += 2
        books = [Spread() for _ in range(k + 1)]
        for _ in range(q):
            word, i = data[at], int(data[at + 1])
            if word == "add":
                m = int(data[at + 2])
                books[i].add(np.array(data[at + 3:at + 3 + m], dtype=np.float64))
                at += 3 + m
            elif word == "join":
                books[i].absorb(books[int(data[at + 2])])
                at += 3
            else:
                out.append("%d %.8f %.8f" % books[i].report())
                at += 2
    print("\n".join(out))


main()
