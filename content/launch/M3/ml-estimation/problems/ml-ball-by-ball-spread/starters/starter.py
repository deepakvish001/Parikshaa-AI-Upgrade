import sys
import numpy as np


class Spread:
    # This class is broken: find what is wrong and repair it.
    def __init__(self):
        self.n = 0
        self.mean = 0.0
        self.squares = 0.0
    def add(self, values):
        total = self.mean * self.n + float(values.sum())
        self.n += len(values)
        self.mean = total / self.n
        self.squares += float((values ** 2).sum())
    def absorb(self, other):
        self.n += other.n
        self.mean = (self.mean + other.mean) / 2
        self.squares += other.squares
    def report(self):
        return self.n, self.mean, self.squares / self.n - self.mean ** 2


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
