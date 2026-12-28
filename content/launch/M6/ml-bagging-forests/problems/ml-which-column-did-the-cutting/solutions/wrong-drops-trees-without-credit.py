import sys
import numpy as np


def cut_credit(trees, X, y, counts):
    n, d = X.shape
    credit = np.zeros(d)
    useful = 0
    for (feature, threshold, left, right), w in zip(trees, counts):
        m = len(feature)
        size = np.zeros(m)
        bills = np.zeros(m)
        rows = np.arange(n)
        node = np.zeros(n, dtype=np.int64)
        while len(rows):
            size += np.bincount(node, w[rows], m)
            bills += np.bincount(node, w[rows] * y[rows], m)
            deeper = left[node] >= 0
            rows, node = rows[deeper], node[deeper]
            goes_left = X[rows, feature[node]] <= threshold[node]
            node = np.where(goes_left, left[node], right[node])
        q = np.divide(bills ** 2, size, out=np.zeros(m), where=size > 0)
        cut = np.flatnonzero(left >= 0)
        fall = (q[left[cut]] + q[right[cut]] - q[cut]) / size[0]
        share = np.bincount(feature[cut], fall, d)
        total = share.sum()
        if total >= 1e-9:
            credit += share / total
            useful += 1
    return credit / max(useful, 1)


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
