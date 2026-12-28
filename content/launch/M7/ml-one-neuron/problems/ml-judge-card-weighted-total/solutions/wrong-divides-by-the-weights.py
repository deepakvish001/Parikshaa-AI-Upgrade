import sys
import numpy as np


def card_totals(X, w, b):
    total = w.sum()
    return X @ w / (total if total != 0 else 1.0) + b


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, b = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        X = np.array(data[at:at + n * d], dtype=np.int64).reshape(n, d)
        at += n * d
        print(" ".join("%.6f" % z for z in card_totals(X, w, b)))


main()
