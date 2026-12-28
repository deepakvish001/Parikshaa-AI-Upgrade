import sys
import numpy as np


def cut_credit(trees, X, y, counts):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(count, kind):
        nonlocal at
        at += count
        return np.array(data[at - count:at], dtype=kind)

    for _ in range(int(data[0])):
        n, d, b = take(3, np.int64)
        X = take(n * d, np.float64).reshape(n, d)
        y = take(n, np.int64)
        trees, counts = [], []
        for _ in range(b):
            counts.append(take(n, np.int64))
            m = take(1, np.int64)[0]
            trees.append((take(m, np.int64), take(m, np.float64), take(m, np.int64), take(m, np.int64)))
        print(" ".join("%.8f" % v for v in cut_credit(trees, X, y, np.array(counts))))


main()
