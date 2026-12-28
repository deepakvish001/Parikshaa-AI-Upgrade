import sys
import numpy as np


def predict(forest, X):
    total = np.zeros(len(X))
    rows = np.arange(len(X))
    for feature, threshold, left, right, value in forest:
        node = np.zeros(len(X), dtype=np.int64)
        while True:
            inside = left[node] >= 0
            if not inside.any():
                break
            goes_left = X[rows, feature[node]] <= threshold[node]
            node = np.where(inside, np.where(goes_left, left[node], right[node]), node)
        total += value[node]
    return total / len(forest)


def thrown_guess(X, y, U, depth, min_rows, Q):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(count, kind):
        nonlocal at
        at += count
        return np.array(data[at - count:at], dtype=kind)

    for _ in range(int(data[0])):
        n, d, b, K, q, depth, min_rows = (int(v) for v in take(7, np.int64))
        X = take(n * d, np.float64).reshape(n, d)
        y = take(n, np.int64)
        U = take(b * K * d, np.float64).reshape(b, K, d)
        Q = take(q * d, np.float64).reshape(q, d)
        print(" ".join("%.8f" % v for v in thrown_guess(X, y, U, depth, min_rows, Q)))


main()
