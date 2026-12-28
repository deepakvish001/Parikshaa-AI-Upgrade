import sys
import numpy as np


def train_in_batches(X, y, orders, size, lr):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, E = (int(x) for x in data[at:at + 3])
        lr, m = float(data[at + 3]), int(data[at + 4])
        at += 5
        sizes = [int(x) for x in data[at:at + m]]
        at += m
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        orders = np.array(data[at:at + E * n], dtype=np.int64).reshape(E, n)
        at += E * n
        for size in sizes:
            losses, w, b = train_in_batches(rows[:, :-1], rows[:, -1], orders, size, lr)
            print(" ".join("%.9f" % v for v in [*losses, *w, b]))


main()
