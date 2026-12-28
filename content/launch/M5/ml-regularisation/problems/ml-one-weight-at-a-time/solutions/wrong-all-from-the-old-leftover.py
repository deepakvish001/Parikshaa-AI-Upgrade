import sys
import numpy as np


def tune_weights(X, y, lam, start, sweeps):
    n, d = X.shape
    columns = [X[:, j].copy() for j in range(d)]
    size = [float(c @ c) / n for c in columns]
    w = [float(v) for v in start]
    e = y - X @ start
    costs = np.zeros(sweeps)
    for s in range(sweeps):
        e = y - X @ np.array(w)
        fixed = e.copy()
        for j in range(d):
            old, new = w[j], 0.0
            if size[j] > 0:
                p = float(columns[j] @ fixed) / n + size[j] * old
                if p > lam:
                    new = (p - lam) / size[j]
                elif p < -lam:
                    new = (p + lam) / size[j]
            if new != old:
                e += columns[j] * (old - new)
                w[j] = new
        costs[s] = float(e @ e) / (2 * n) + lam * sum(abs(v) for v in w)
    return np.array(w), costs


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lam, sweeps = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        start = np.array(data[at:at + d], dtype=np.float64)
        at += d
        w, costs = tune_weights(X, y, lam, start, sweeps)
        print(" ".join("%.9f" % (v + 0.0) for v in w))
        print(" ".join("%.9f" % v for v in costs))


main()
