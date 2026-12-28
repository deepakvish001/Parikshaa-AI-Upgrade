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


def grow(X, y, u, depth, min_rows):
    feature, threshold, left, right, value = [], [], [], [], []
    nodes = [(np.arange(len(y)), 0)]
    k = 0
    while k < len(nodes):
        rows, level = nodes[k]
        ys = y[rows]
        n, s = len(rows), ys.sum()
        ask, cut, a, c = -1, 0.0, -1, -1
        if level < depth and n >= min_rows and ys.min() < ys.max():
            part = X[rows]
            lo, hi = part.min(axis=0), part.max(axis=0)
            cuts = lo + u[k] * (hi - lo)
            goes_left = part <= cuts
            nl = goes_left.sum(axis=0)
            nr = n - nl
            sl = ys @ goes_left
            sr = s - sl
            best = -np.inf
            for j in np.flatnonzero((lo < hi) & (nl > 0) & (nr > 0)):
                fall = (sl[j] ** 2 / nl[j] + sr[j] ** 2 / nr[j] - s ** 2 / n) / n
                if fall > best + 1e-9:
                    best, ask = fall, int(j)
            if ask >= 0 and best <= 1e-9:
                ask = -1
            if ask >= 0:
                cut = cuts[ask]
                a, c = len(nodes), len(nodes) + 1
                nodes.append((rows[goes_left[:, ask]], level + 1))
                nodes.append((rows[~goes_left[:, ask]], level + 1))
        feature.append(ask)
        threshold.append(cut)
        left.append(a)
        right.append(c)
        value.append(s / n)
        k += 1
    return tuple(np.array(v) for v in (feature, threshold, left, right, value))


def thrown_guess(X, y, U, depth, min_rows, Q):
    forest = [grow(X, y.astype(np.float64), u, depth, min_rows) for u in U]
    return predict(forest, Q)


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
