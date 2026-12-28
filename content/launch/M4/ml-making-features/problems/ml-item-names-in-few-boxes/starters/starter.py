import sys
import numpy as np


def fill_boxes(seen, names, basket, qty, n, k):
    pass


def letters(words):
    raw = np.array(words, dtype="S10").view(np.uint8).reshape(len(words), 10).astype(np.int64)
    return np.where(raw > 0, raw - 96, 0)


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        T, N, n, k = map(int, read().split())
        seen = letters(read().split())
        names = letters(read().split())
        basket = np.array(read().split(), dtype=np.int64)
        qty = np.array(read().split(), dtype=np.int64)
        for row in fill_boxes(seen, names, basket, qty, n, k):
            print(" ".join("%.6f" % v for v in row))


main()
