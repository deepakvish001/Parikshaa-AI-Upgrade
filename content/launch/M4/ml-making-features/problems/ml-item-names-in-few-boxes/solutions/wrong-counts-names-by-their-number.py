import sys
import numpy as np


def fill_boxes(seen, names, basket, qty, n, k):
    h = np.zeros(len(names), dtype=np.int64)
    for c in names.T:
        h = np.where(c > 0, (37 * h + c) % 10007, h)
    sign = 1 - 2 * (h // k % 2)
    table = np.zeros((n, k + 1))
    np.add.at(table, (basket, h % k), sign * qty)
    base = 27 ** np.arange(names.shape[1], dtype=np.int64)
    exact = h
    old = np.zeros(len(seen), dtype=np.int64)
    for c in seen.T:
        old = np.where(c > 0, (37 * old + c) % 10007, old)
    known, counts = np.unique(old, return_counts=True)
    at = np.minimum(np.searchsorted(known, exact), len(known) - 1)
    common = np.where(known[at] == exact, counts[at], 0) / len(seen)
    np.add.at(table[:, k], basket, common)
    return table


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
