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


def column_worth(forest, X, y, perms):
    base = np.mean([np.mean((predict([tree], X) - y) ** 2) for tree in forest])
    mixed = X.copy()
    worth = np.zeros(X.shape[1])
    for j in range(X.shape[1]):
        for order in perms:
            mixed[:, j] = X[order, j]
            worth[j] += np.mean([np.mean((predict([tree], mixed) - y) ** 2) for tree in forest]) - base
        mixed[:, j] = X[:, j]
    return worth / len(perms)


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(count, kind):
        nonlocal at
        at += count
        return np.array(data[at - count:at], dtype=kind)

    for _ in range(int(data[0])):
        n, d, b, r = take(4, np.int64)
        X = take(n * d, np.float64).reshape(n, d)
        y = take(n, np.float64)
        perms = take(r * n, np.int64).reshape(r, n)
        forest = []
        for _ in range(b):
            m = take(1, np.int64)[0]
            forest.append((take(m, np.int64), take(m, np.float64), take(m, np.int64), take(m, np.int64), take(m, np.float64)))
        print(" ".join("%.8f" % v for v in column_worth(forest, X, y, perms)))


main()
